"""Record the hero video: the real SlowUnfollow app, with made-up data, while a cleanup runs.

    npm run video        # writes public/videos/app-demo.{mp4,webm} and app-demo-poster.jpg

Needs the app's repository (https://github.com/Moanesbbr/slow-unfollow) cloned next to this folder,
or SLOWUNFOLLOW_APP set to its path, with its requirements installed, plus imageio-ffmpeg
(pip install imageio-ffmpeg) for the encoder.

Same sandbox as the app's tests/qa/app_walkthrough.py: its own data, APPDATA and Downloads folders
in a temp folder, a separate window port, and nothing launched. The engine is the real Engine class
working on a pretend Instagram (the app's tests/fake_instagram.py) at a fast pace, so the Home screen
moves in seconds.
"""

import os
import random
import shutil
import subprocess
import sys
import tempfile
import time
import types

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
OUT = os.path.join(SITE, "public", "videos")


def app_repo():
    """The SlowUnfollow app's repository: $SLOWUNFOLLOW_APP, or a folder next to this one."""
    tried = [os.environ.get("SLOWUNFOLLOW_APP", "")]
    tried += [os.path.join(os.path.dirname(SITE), name) for name in ("slow-unfollow", "mutuals", "slowunfollow")]
    for path in tried:
        if path and os.path.isfile(os.path.join(path, "slowunfollow", "engine.py")):
            return path
    sys.exit("Can't find the SlowUnfollow app. Clone it next to this folder, or set SLOWUNFOLLOW_APP to its path.\n"
             "Tried: " + ", ".join(p for p in tried if p))


REPO = app_repo()
SANDBOX = tempfile.mkdtemp(prefix="slowunfollow-video-")
for k, sub in (("SLOWUNFOLLOW_HOME", "home"), ("APPDATA", "appdata"), ("USERPROFILE", "profile"), ("HOME", "profile")):
    os.environ[k] = os.path.join(SANDBOX, sub)
    os.makedirs(os.environ[k], exist_ok=True)
os.environ["SLOWUNFOLLOW_GUI_PORT"] = "47798"
os.environ["SLOWUNFOLLOW_NO_FSYNC"] = "1"
sys.path[:0] = [REPO, os.path.join(REPO, "tests")]

import imageio_ffmpeg  # noqa: E402
from fake_export import DAY, lv, make, named  # noqa: E402
from fake_instagram import FakeInstagram  # noqa: E402
from PySide6 import QtCore, QtWidgets  # noqa: E402
from PySide6.QtCore import Qt  # noqa: E402

from slowunfollow import config, engine, rules, store, workflow  # noqa: E402
from slowunfollow.notify import SilentNotifier  # noqa: E402

ME = "demo.account"
FPS = 15
rng = random.Random(11)
now = time.time()
WORDS = ["luna", "kai", "mila", "noah", "zoe", "leo", "ivy", "max", "ada", "eli", "nova", "finn", "rio", "sky"]
TAILS = ["photo", "art", "travels", "studio", "daily", "eats", "design", "_fit", ".films", "music"]


def handle(i):
    return f"{rng.choice(WORDS)}{rng.choice(['.', '_', ''])}{rng.choice(TAILS).strip('._')}{rng.randint(1, 99)}"


mutuals = {handle(i): int(now - rng.uniform(30, 2500) * DAY) for i in range(310)}
fans = {handle(i): int(now - rng.uniform(5, 2500) * DAY) for i in range(925)}
nfb = {handle(i): int(now - rng.uniform(5, 2500) * DAY) for i in range(381)}
requests = {handle(i): int(now - rng.uniform(100, 3300) * DAY) for i in range(240)}
dl = os.path.join(os.environ["USERPROFILE"], "Downloads")
os.makedirs(dl)
zip_path = make(named(dl, ME, time.strftime("%Y-%m-%d")), owner=ME, followers={**mutuals, **fans},
                following={**mutuals, **nfb}, close_friends=lv(*list(fans)[:4]),
                requests_sent={u: (ts, u, f"id_{u}") for u, ts in requests.items()})
ig = FakeInstagram(ME, list(mutuals) + list(fans), list(mutuals) + list(nfb), requested=requests, clock=time.time)

# the engine module alone sees a fast pace, so the screen moves within seconds
_load = config.load


def fast_load(account):
    cfg = _load(account)
    cfg.update(gap_seconds=[0.6, 1.2], break_minutes=[0.01, 0.02], active_hours=["00:00", "23:59"],
               limits={"per_hour": [400, 500], "per_day": [180, 180]},
               adaptive_pace={"enabled": False, "max_per_hour": 400, "half_life_days": 4, "learn_days": 28})
    cfg["pattern_breaking"].update(long_pause_chance=0, session_actions=[400, 500], daily_start_jitter_minutes=[0, 0],
                                   daily_end_jitter_minutes=[0, 0], light_day_chance=0)
    return cfg


engine.config = types.SimpleNamespace(load=fast_load)
ENG = {"eng": None, "next": 0}
engine.engine_running = lambda port=engine.LOCK_PORT: ENG["eng"] is not None

from slowunfollow.app import procs  # noqa: E402

procs._spawn = lambda args: types.SimpleNamespace(pid=0)
procs.install_startup = lambda: None

from slowunfollow.app import main as appmain, theme  # noqa: E402
from slowunfollow.app.context import Context  # noqa: E402

app = QtWidgets.QApplication(sys.argv)
app.setStyle("Fusion")
theme.set_mode("dark")
app.setStyleSheet(theme.qss())
app.setQuitOnLastWindowClosed(False)

# set up as the 4-step setup would have: imported, a goal, signed in, started
ctx = Context(None)
snap, _ = ctx.import_paths([zip_path])
ctx.cfg["accepted_risk"] = True
ctx.save_cfg()
plan = rules.build_plan(snap, ctx.cfg["rules"], ctx.safe, ctx.done())
workflow.set_items(ME, workflow.CLEANUP, plan.actions, snap)
store.write_json(store.file_in(ME, "login.json"), {"state": "ok", "user": ME, "at": time.time()})
engine.claim_owner(ME)
ENG["eng"] = engine.Engine(ME, driver=ig, clock=time.time, sleep=lambda s: None, rng=random.Random(5),
                           notifier=SilentNotifier({}, lambda *a: None), log=lambda *a: None)
for _ in range(60):                     # some history before the camera rolls
    ENG["eng"].next_action_at = 0
    ENG["eng"].st["next_action_at"] = 0
    ENG["eng"].step()

ctx = Context(ME)
win = appmain.Window(ctx)
win.resize(1280, 800)
win.setAttribute(Qt.WA_DontShowOnScreen, True)
win.show()


def engine_tick():
    e = ENG["eng"]
    if e and time.time() >= ENG["next"]:
        s = e.step()
        ENG["next"] = time.time() + min(s or 1, 2)


frames_dir = os.path.join(SANDBOX, "frames")
os.makedirs(frames_dir)
frame = {"n": 0}


def capture():
    win.grab().save(os.path.join(frames_dir, f"{frame['n']:05d}.jpg"), "JPG", 95)   # JPEG: fast enough for 15 fps
    frame["n"] += 1


def refresh():
    win.tick()
    p = win.pages.get("home")
    if p and win.stack.currentWidget() is p:
        p.refresh()


SCRIPT = [  # (at seconds, action)
    (0.0, lambda: win.go("home")),
    (6.5, lambda: win.go("people")),
    (9.0, lambda: win.page("people").list.search.setText("luna")),
    (11.5, lambda: win.page("people").list.search.setText("")),
    (12.0, lambda: win.go("requests")),
    (15.0, lambda: win.go("home")),
]
END = 20.0
t0 = {"t": None}


def tick():
    if t0["t"] is None:
        t0["t"] = time.time()
    t = time.time() - t0["t"]
    while SCRIPT and SCRIPT[0][0] <= t:
        SCRIPT.pop(0)[1]()
    if t >= END:
        timer.stop()
        app.quit()


QtCore.QTimer.singleShot(1200, lambda: (timer.start(int(1000 / FPS)), etimer.start(120), rtimer.start(900)))
timer = QtCore.QTimer()
timer.timeout.connect(lambda: (tick(), capture()))
etimer = QtCore.QTimer()
etimer.timeout.connect(engine_tick)
rtimer = QtCore.QTimer()
rtimer.timeout.connect(refresh)
app.exec()

os.makedirs(OUT, exist_ok=True)
ff = imageio_ffmpeg.get_ffmpeg_exe()
fps = frame["n"] / END                  # what was really captured: the video plays in real time
src = ["-framerate", f"{fps:.3f}", "-i", os.path.join(frames_dir, "%05d.jpg")]
subprocess.run([ff, "-y", "-loglevel", "error", *src, "-vf", f"fps={FPS},scale=1280:-2,format=yuv420p", "-color_range", "tv", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                "-crf", "26", "-preset", "slow", "-movflags", "+faststart", os.path.join(OUT, "app-demo.mp4")], check=True)
subprocess.run([ff, "-y", "-loglevel", "error", *src, "-vf", f"fps={FPS},scale=1280:-2", "-c:v", "libvpx-vp9", "-b:v", "0",
                "-crf", "38", "-row-mt", "1", os.path.join(OUT, "app-demo.webm")], check=True)
subprocess.run([ff, "-y", "-loglevel", "error", "-i", os.path.join(frames_dir, "00002.jpg"), "-vf", "scale=1280:-2",
                "-q:v", "3", os.path.join(OUT, "app-demo-poster.jpg")], check=True)
print(f"{frame['n']} frames ({fps:.1f} fps) -> {OUT}")
for f in sorted(os.listdir(OUT)):
    print(f"  {f}: {os.path.getsize(os.path.join(OUT, f)) // 1024} KB")
shutil.rmtree(SANDBOX, ignore_errors=True)
