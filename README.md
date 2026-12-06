# Smart Job Recruitment & Ranking System

Algorithms course project. Applicants are scored by weighted criteria and ranked using sorting and searching algorithms.

## Scoring

| Criteria | Weight |
| --- | --- |
| Skills | 40% |
| Test score | 30% |
| Experience (years x 10, max 100) | 20% |
| English | 10% |

## Algorithms

- Merge Sort and Quick Sort for ranking applicants by score
- Insertion Sort for adding new applicants in ID order
- Binary Search to find an applicant by ID
- Timing comparison between the algorithms

## Project Structure

```
cpp/main.cpp        C++ console program
web/index.html      Website
web/style.css
web/algorithms.js   Same algorithms as the C++ code
web/app.js
```

## How to Run

C++:

```
g++ -std=c++11 cpp/main.cpp -o cpp/recruitment.exe
cpp/recruitment.exe
```

Website: open `web/index.html` in the browser, or run:

```
python -m http.server 5100 --directory web
```

then open http://localhost:5100
