## QUICK OVERVIEW

| Day | Core Theme | Primary Resources | Output / Check‑point |
|-----|------------|-------------------|----------------------|
| 1 | Set‑up & Fundamentals | • Python.org installer  <br>• “Automate the Boring Stuff” Ch‑1‑2  <br>• freeCodeCamp 3‑hr intro video | Python installed, “Hello, World!” script, variables & basic I/O |
| 2 | Control Flow | • “Automate…” Ch‑3‑4  <br>• Codecademy “Python: Conditionals” (free) | Write a number‑guessing game (if/else, loops) |
| 3 | Data Structures I | • “Automate…” Ch‑5 (lists)  <br>• Real‑Python article “Python Lists and List Comprehensions” | Manipulate lists, create a simple to‑do list app |
| 4 | Data Structures II & Functions | • “Automate…” Ch‑6 (dictionaries)  <br>• “Automate…” Ch‑7 (functions) | Build a contact‑book using dicts + functions |
| 5 | Working with Files & Exceptions | • “Automate…” Ch‑8‑9  <br>• Corey Schafer YouTube “Reading & Writing Files” | Write a script that logs user input to a CSV file, with error handling |
| 6 | Intro to Modules & Packages + Mini‑Project | • “Automate…” Ch‑10  <br>• Official docs on `pip` & `requests`  <br>• Mini‑project specs
(see below) | Install a third‑party library, complete mini‑project |
| 7 | Review, Refactor & Next Steps | • Review notes, re‑run all scripts  <br>• “Python Crash Course” Chapter 1‑2 (optional) | Clean, comment, push code to a GitHub repo, write a 200‑word reflection |

---

## DETAILED DAILY ACTION PLAN

### **Day 1 – Environment & Basics**
1. **Install Python 3.x** (latest stable) from <https://python.org/downloads>.
   - Choose the “Add Python to PATH” option.
   - Verify: `python --version` in a terminal/command‑prompt.
2. **Set up a coding workspace**
   - Create a folder `~/python‑learning/` (or `C:\python‑learning`).
   - Install VS Code (free) + the “Python” extension (auto‑completion, linting).
3. **First script** – Open VS Code, create `hello.py`:
   ```python
   print("Hello, World!")
   ```
   Run with `python hello.py`. Confirm output.
4. **Read/Watch** (≈45 min):
   - “Automate the Boring Stuff with Python” – Chapters 1‑2 (install, variables, `input()`, `print()`).
   - freeCodeCamp 3‑hour intro (skip to 0:00‑30:00 for fundamentals).
5. **Hands‑on practice (30 min)**
   - Write a script that asks for your name and age, then prints:
     `"Hi <name>, you will be <age+1> next year!"`
   - Experiment with **string concatenation**, **type conversion** (`int()`), and **comments**.
6. **Reflection (5 min)** – Note in a notebook (digital or paper):
   - New terms: interpreter, script, variable, data type.
   - Any confusion? (e.g., why `input()` returns a string).

---

### **Day 2 – Control Flow**
1. **Review** yesterday’s script; run it again to ensure everything works.
2. **Study**: “Automate…” Chapters 3‑4 (if/else, while loops, `for` loops, `range`).
3. **Mini‑exercise (45 min)** – **Number Guessing Game**
   - Randomly pick a number 1‑100 (`random.randint`).
   - Prompt the user to guess; give “too high/low” hints.
   - Use a `while` loop; break when guessed.
   - Add a counter of attempts and display it at the end.
4. **Optional video** (15 min): Corey Schafer “Python If Statements”.
5. **Checkpoint** – Commit the script to Git:
   ```bash
   git init
   git add guessing_game.py
   git commit -m "Day2: number guessing game"
   ```
6. **Reflection** – Write one sentence describing the difference between `while` and `for`.

---

### **Day 3 – Lists & List Comprehensions**
1. **Read**: “Automate…” Chapter 5 (lists) + Real‑Python article on list comprehensions.
2. **Practice (30 min)** – Create a **to‑do list** program:
   - Store tasks in a list.
   - Show menu: add, view, remove, quit.
   - Persist the list **only in memory** for now.
3. **Explore** list methods (`append`, `pop`, `remove`, `sort`, slicing).
4. **Exercise (15 min)** – Write a one‑liner list comprehension that produces a list of squares of even numbers from 1‑20.
5. **Checkpoint** – Push to GitHub (create a repo `python‑learning‑sprint`).
6. **Reflection** – Note a real‑world example where a list is useful (e.g., shopping cart).

---

### **Day 4 – Dictionaries & Functions**
1. **Read**: “Automate…” Chapter 6 (dicts) + Chapter 7 (functions).
2. **Build**: **Contact Book**
   - Use a dictionary where the key is the contact’s name, the value is another dict (`phone`, `email`).
   - Implement functions: `add_contact()`, `lookup_contact()`, `remove_contact()`, `list_contacts()`.
   - Simple text‑menu loop.
3. **Key concepts to practice**
   - Default values (`dict.get(key, default)`).
   - Parameter passing, `return` statements, docstrings.
4. **Testing** – Run the script, add 3 contacts, look them up, delete one.
5. **Checkpoint** – Add a `README.md` describing the project and push.
6. **Reflection** – Write a short paragraph on why functions improve code readability.

---

### **Day 5 – Files & Error Handling**
1. **Read**: “Automate…” Chapters 8‑9 (reading/writing files, exceptions).
2. **Task** – **Log‑to‑CSV**
   - Prompt user for a short note (e.g., “What did I learn today?”).
   - Append a row to `learning_log.csv` with columns: `date, note`.
   - Use `with open(..., 'a', newline='') as f:` and `csv.writer`.
   - Add `try/except` to handle I/O errors gracefully.
3. **Bonus** – Write a function `load_log()` that reads the CSV and prints the last 5 entries.
4. **Checkpoint** – Verify the CSV opens in Excel/Sheets. Commit changes.
5. **Reflection** – Note how persistent storage differs from in‑memory variables.

---

### **Day 6 – Modules, Packages & Mini‑Project**
1. **Learn**: Installing third‑party packages with `pip`.
   - Example: `pip install requests`.
2. **Mini‑Project Specification** – **Weather CLI** (≈30‑45 min of coding)
   - Use the free OpenWeatherMap API (no key needed for basic current‑weather endpoint).
   - Prompt the user for a city name.
   - Call `requests.get(...)`, parse JSON, display temperature, description.
   - Handle possible errors (invalid city, network failure).
   - Organize code into two files: `weather.py` (core logic) and `cli.py` (user interface).
   - Add a `requirements.txt` containing `requests`.
3. **Documentation** – Write a docstring for each function, and a short usage note in `README.md`.
4. **Version control** – Commit all project files, tag the commit: `git tag v1.0-weather-cli`.
5. **Reflection** – Summarize what you learned about:
   - Importing (`import weather`),
   - External libraries,
   - API interaction,
   - Packaging basics.

---

### **Day 7 – Review, Refactor & Next Steps**
1. **Run through** every script from Day 1‑6.
   - Fix any bugs that surface after a day’s break.
   - Add **type hints** (`def add_contact(name: str) -> None:`) where comfortable.
2. **Code cleanup**
   - Ensure consistent **PEP‑8** formatting (run `python -m pip install black` then `black .`).
   - Add comments explaining non‑obvious lines.
3. **Publish** – Push the final repository to GitHub (if not already).
4. **Write a 200‑word reflection** (in the repo’s `REFLECTION.md`) covering:
   - What you can now do with Python.
   - The concept that felt hardest and how you solved it.
   - Your next learning target (e.g., “Learn about classes & OOP” or “Build a Flask web app”).
5. **Plan continuation** – Choose one of the following 2‑week follow‑up tracks and schedule the first session:
   - **OOP & Classes** (Automate ch‑11, “Python Crash Course” ch‑9).
   - **Data Analysis** (pandas & matplotlib basics).
   - **Web Automation** (Selenium, BeautifulSoup).

---

## PRODUCTIVITY HACKS & TRACKING

| Hack | How to Apply |
|------|--------------|
| **Time‑boxing** | Set a timer (Pomodoro: 25 min work + 5 min break). After 4 cycles, take a 15‑min longer break. |
| **Daily “Done” list** | At the end of each day, check off the day’s bullet items. Un‑finished tasks move to the next day’s top. |
| **Spaced repetition** | Review key terms (list, dict, function, exception) on Day 4 and Day 7 using a flash‑card app (Anki/Quizlet). |
| **Accountability** | Share your GitHub repo link with a friend or post a daily update on a learning Slack/Discord channel. |
| **Environment** | Keep VS Code open only to the current day’s folder to avoid distraction from other projects. |

---

## QUICK REFERENCE CHEAT‑SHEET (keep it next to your monitor)

```python
# Variables & I/O
name = input("Your name? ")
age = int(input("Your age? "))
print(f"Hi {name}, next year you'll be {age+1}")

# Control flow
if age < 18:
    print("You are a minor")
elif age < 65:
    print("Adult")
else:
    print("Senior")

# Loops
for i in range(5):
    print(i)          # 0 1 2 3 4

while True:
    guess = int(input("Guess: "))
    if guess == secret: break
    print("higher" if guess < secret else "lower")

# List & comprehension
nums = [1,2,3,4,5]
squares = [x*x for x in nums if x%2==0]   # [4, 16]

# Dict
phonebook = {"alice": "555‑1234", "bob": "555‑9876"}
phonebook["carol"] = "555‑0000"
print(phonebook.get("dave", "not found"))

# Function
def greet(name: str) -> str:
    """Return a friendly greeting."""
    return f"Hello, {name}!"

# File I/O
with open("log.txt", "a") as f:
    f.write("new entry\n")

# Importing third‑party
import requests
resp = requests.get("https://api.openweathermap.org/data/2.5/weather",
                    params={"q":"London","appid":"YOUR_KEY","units":"metric"})
data = resp.json()
print(data["main"]["temp"], "°C")
```

---

### **You’re ready!**
Follow the schedule, push each day's code to GitHub, and you’ll finish the week with a solid Python foundation **and a public portfolio of 5‑plus functional scripts**. Good luck, and enjoy the learning journey!
