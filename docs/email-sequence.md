# Seven-email welcome sequence (draft)

Status: copy draft only. Nothing is connected. Keep the current architecture: the site form posts to the n8n webhook and Brevo sends the emails. Do not duplicate sending in the frontend, and do not put keys in the repo.

## Setup to decide (needs Larbi)
1. Where subscribers are stored (Brevo list) and whether Brevo automation or n8n wait nodes send emails 2 to 7.
2. Each email needs a visible unsubscribe link and the sender identity (Brevo adds the footer).
3. Segmentation tags (below) need either a short question in email 1 (link clicks set a tag) or the form `source` field already sent (`location.pathname`).

## Segments
- Puppy arriving soon
- Puppy already at home
- Potty-training problem
- Night crying
- Biting and teething

Simplest start: email 1 ends with five links ("What is your biggest challenge?"). A click tags the contact and does not change the order of emails.

## Schedule
| # | Day | Subject idea | Link to |
|---|---|---|---|
| 1 | 0 | Your New Puppy Survival Guide is here | guide + `/blog/new-puppy-checklist/` |
| 2 | 1 | Your puppy's first night home | `/blog/puppy-first-night-home/` |
| 3 | 3 | A simple potty schedule | `/blog/puppy-potty-training-schedule/` |
| 4 | 5 | Puppy biting: pause, redirect, reward | `/blog/how-to-stop-puppy-biting/` |
| 5 | 7 | Crate and sleep routine | `/blog/crate-training-a-puppy/` and `/blog/puppy-nap-and-sleep-schedule/` |
| 6 | 9 | What you really need (and what you can skip) | `/blog/puppy-essentials-list/` |
| 7 | 12 | Coming soon: the Puppy First 30 Days Planner | `/shop/puppy-first-30-days-planner/` |

## Copy outline (rules: only claims already in our articles, no invented stats, no vet claims)
**1. Delivery.** Here is your guide (button). How to use it: read the 14-day plan first, print the checklist, start with Day 1. One question at the end: biggest challenge (5 links).
**2. First night.** Set up a safe sleeping space, a last potty trip, what is normal on night one. Link to the article.
**3. Potty.** Take your puppy out after sleeping, eating and playing, reward right after the puppy goes outside, stay patient with accidents. Link.
**4. Biting.** It is normal. Pause, redirect to a toy, reward calm. Link.
**5. Crate and sleep.** Introduce the crate with treats, keep naps regular. Link to both.
**6. Essentials.** Short list of what is needed, honest note that some links are affiliate links.
**7. Planner.** Say it is not available yet, no price. Offer a reply-to-this-email option for what they would want in it. Do not call it a launch until checkout exists.

Always add: "General information only, not veterinary advice."

## Do not
- Do not claim a number of subscribers, reviews or results.
- Do not email people who have not signed up (see `/privacy/`).
