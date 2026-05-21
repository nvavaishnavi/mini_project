from flask import Flask, render_template, request, redirect, session, url_for
import sqlite3
from datetime import datetime

app = Flask(__name__)
app.secret_key = "super_secret_key"


# ---------------- DATABASE CONNECTION ----------------
def get_db():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn


# ---------------- CREATE TABLES ----------------
def init_db():
    conn = get_db()

    conn.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        username TEXT UNIQUE NOT NULL,
        email TEXT NOT NULL,
        password TEXT NOT NULL
    )
    ''')

    conn.execute('''
    CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        source TEXT NOT NULL,
        link TEXT UNIQUE NOT NULL,
        location TEXT NOT NULL,
        type TEXT NOT NULL,
        postedBy TEXT NOT NULL,
        postedAt TEXT NOT NULL,
        reports INTEGER DEFAULT 0
    )
    ''')

    conn.commit()
    conn.close()


init_db()


# ---------------- HOME ----------------
@app.route('/')
def index():
    return render_template("index.html")


# ---------------- SIGNUP ----------------
@app.route('/signup', methods=["GET", "POST"])
def signup():

    if request.method == "POST":

        name = request.form["name"]
        username = request.form["username"]
        email = request.form["email"]
        password = request.form["password"]

        conn = get_db()

        try:
            conn.execute(
                "INSERT INTO users (name, username, email, password) VALUES (?, ?, ?, ?)",
                (name, username, email, password)
            )
            conn.commit()

            return redirect("/login")

        except sqlite3.IntegrityError:
            return render_template("signup.html", error="⚠️ Username already exists!")

    return render_template("signup.html")


# ---------------- LOGIN ----------------
@app.route('/login', methods=["GET", "POST"])
def login():

    if request.method == "POST":

        username = request.form["username"]
        password = request.form["password"]

        conn = get_db()

        user = conn.execute(
            "SELECT * FROM users WHERE username = ? AND password = ?",
            (username, password)
        ).fetchone()

        if user:
            session["user"] = user["username"]
            return redirect("/contribute")

        return render_template("login.html", error="❌ Invalid username or password")

    return render_template("login.html")


# ---------------- DASHBOARD ----------------
@app.route('/dashboard')
def dashboard():

    if "user" not in session:
        return redirect("/login")

    conn = get_db()

    user_jobs = conn.execute(
        "SELECT * FROM jobs WHERE postedBy=?",
        (session["user"],)
    ).fetchall()

    if len(user_jobs) == 0:
        return redirect("/contribute")

    # 🔥 Hide jobs after 3 reports
    jobs = conn.execute(
        "SELECT * FROM jobs WHERE reports < 3 ORDER BY id DESC"
    ).fetchall()

    return render_template("dashboard.html", jobs=jobs)


# ---------------- CONTRIBUTE ----------------
@app.route('/contribute', methods=["GET", "POST"])
def contribute():

    if "user" not in session:
        return redirect("/login")

    conn = get_db()

    user_jobs = conn.execute(
        "SELECT * FROM jobs WHERE postedBy=?",
        (session["user"],)
    ).fetchall()

    has_posted = len(user_jobs) > 0

    if request.method == "POST":

        title = request.form["title"]
        company = request.form["company"]
        source = request.form["source"]
        link = request.form["link"]
        location = request.form["location"]
        jobtype = request.form["type"]

        try:
            conn.execute(
                """INSERT INTO jobs
                (title, company, source, link, location, type, postedBy, postedAt)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
                (
                    title,
                    company,
                    source,
                    link,
                    location,
                    jobtype,
                    session["user"],
                    datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                )
            )

            conn.commit()

            return redirect("/dashboard")

        except sqlite3.IntegrityError:
            return render_template(
                "contribute.html",
                has_posted=has_posted,
                error="⚠️ This job link already exists!"
            )

    return render_template("contribute.html", has_posted=has_posted)


# ---------------- DELETE JOB ----------------
@app.route('/delete_job/<int:job_id>')
def delete_job(job_id):

    if "user" not in session:
        return redirect("/login")

    conn = get_db()

    conn.execute(
        "DELETE FROM jobs WHERE id=? AND postedBy=?",
        (job_id, session["user"])
    )

    conn.commit()

    return redirect("/dashboard")


# ---------------- EDIT JOB ----------------
@app.route('/edit_job/<int:job_id>', methods=["GET", "POST"])
def edit_job(job_id):

    if "user" not in session:
        return redirect("/login")

    conn = get_db()

    job = conn.execute(
        "SELECT * FROM jobs WHERE id=? AND postedBy=?",
        (job_id, session["user"])
    ).fetchone()

    if not job:
        return redirect("/dashboard")

    if request.method == "POST":

        title = request.form["title"]
        company = request.form["company"]
        source = request.form["source"]
        link = request.form["link"]
        location = request.form["location"]
        jobtype = request.form["type"]

        try:
            conn.execute(
                """UPDATE jobs SET
                title=?, company=?, source=?, link=?, location=?, type=?
                WHERE id=? AND postedBy=?""",
                (
                    title,
                    company,
                    source,
                    link,
                    location,
                    jobtype,
                    job_id,
                    session["user"]
                )
            )

            conn.commit()

            return redirect("/dashboard")

        except sqlite3.IntegrityError:
            return render_template(
                "edit_job.html",
                job=job,
                error="⚠️ This job link already exists!"
            )

    return render_template("edit_job.html", job=job)


# ---------------- REPORT JOB ----------------
@app.route('/report_job/<int:job_id>')
def report_job(job_id):

    if "user" not in session:
        return redirect("/login")

    conn = get_db()

    job = conn.execute(
        "SELECT * FROM jobs WHERE id=?",
        (job_id,)
    ).fetchone()

    if not job:
        return redirect("/dashboard")

    # prevent self-report
    if job["postedBy"] == session["user"]:
        return redirect("/dashboard")

    conn.execute(
        "UPDATE jobs SET reports = reports + 1 WHERE id=?",
        (job_id,)
    )

    conn.commit()

    return redirect(url_for("dashboard", msg="reported"))


# ---------------- LOGOUT ----------------
@app.route('/logout')
def logout():
    session.clear()
    return redirect("/")


# ---------------- RUN ----------------
if __name__ == "__main__":
    app.run(debug=True)