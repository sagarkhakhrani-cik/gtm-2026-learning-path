# GTM 2026 Learning Path

A ten-course Google Tag Manager learning path with a local practice website. Live site: https://sagarkhakhrani-cik.github.io/gtm-2026-learning-path/

Exams are supervised and run on a separate site that is not part of this repository.

## Assumptions made when this was built

- Audience: internal team members who know the Braze Learning style of learning paths. The layout follows that general format (path page, course cards, lesson pages with an outline, separate assessments). No vendor logos or brand assets are used.
- Practice site currency is USD and can be changed in `practice-site/js/gtm-config.js`.
- Exams are taken on a screen-sharing call. The exam site is separate and is not linked from the learning site, so learners do not see questions while studying.
- Course durations shown on the cards are rough planning estimates, not measured times.
- All brands in scenarios are fictional.
- Vendor interfaces and policies change. Steps were written from knowledge of the products, not checked live against the interfaces on the build date. Callouts in the lessons mark the areas most likely to have moved.

## Structure

```
index.html                  Learning path landing page
resources.html              Official entry points, glossary, conventions
modules/                    One page per course (01 to 10)
assets/css/course.css       Course styles
assets/js/course-data.js    Course list and lesson counts
assets/js/course.js         Page chrome and progress tracking (browser localStorage)
practice-site/              Kettle & Leaf, the local website used in every lab
```

## Viewing the course

Open `index.html` in a browser. The course pages work from the file system. Lesson progress is stored in that browser only.

## Running the practice site (required for labs)

The practice site must be served over localhost. From the `practice-site` folder:

```
python -m http.server 8080
```

or

```
npx http-server -p 8080
```

Then open http://localhost:8080/ and follow Course 2.

Learners edit two files during the path:

- `practice-site/js/gtm-config.js`: their own training container ID, and the consent mode switch for Course 8.
- `practice-site/js/datalayer.js`: the data layer hooks they implement. A reference is in `practice-site/solutions/datalayer.solution.js`.

To give each learner a clean start, hand out a fresh copy of the `practice-site` folder.

## Ground rules for learners

- Use a training GTM container and a training GA4 property. Never a client's.
- Enter made-up data in forms.
- Do not put client IDs, keys, or personal data in the practice site or in chat tools.

## Editing content

- Lessons: edit the HTML in `modules/`. If you add or remove a `<section class="lesson">`, update the `lessons` count for that course in `assets/js/course-data.js`.
