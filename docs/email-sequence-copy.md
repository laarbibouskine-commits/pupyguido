# Welcome sequence: final copy, emails 1 to 7 (ready to paste into Brevo)

Status: DRAFT. Not connected to Brevo or n8n, nothing is sent. Needs Larbi's approval and a decision on where the automation runs (see `email-sequence.md`).

Rules used: only claims that are already in our published articles, no stats, no vet claims, no price, no promises about the planner. Brevo adds the unsubscribe link and address footer. Every link carries UTM tags: `?utm_source=email&utm_medium=welcome&utm_campaign=seq&utm_content=eN` (replace N). Sender name: Larbi from PuppyGuido.

Footer line in every email: "General information only, not veterinary advice. If you are worried about your puppy, call your vet."

---
## Email 1 (day 0): delivery
**Subject:** Your New Puppy Survival Guide is here
**Preview:** Start with Day 1. Print the checklist.

Hi,

Thanks for joining PuppyGuido. Your free New Puppy Survival Guide is here:

[Button: Open my guide] -> guide download link (keep the current delivery link from the n8n workflow)

How to use it:
1. Read the 14-day plan once, start to finish.
2. Print the checklist and put it where you will see it.
3. Do just Day 1 today. One step at a time is enough.

Over the next two weeks I will send you short emails on the things new puppy parents ask about most: the first night, potty training, biting, crate and sleep, and what to buy.

One question: what is your biggest challenge right now? Click one:
- My puppy is coming soon -> link tag `arriving`
- My puppy is already home -> link tag `athome`
- Potty accidents -> link tag `potty`
- Crying at night -> link tag `night`
- Biting and chewing -> link tag `biting`

Larbi
PuppyGuido

---
## Email 2 (day 1): first night
**Subject:** Your puppy's first night home
**Preview:** Expect a noisy night and a better second night.

Hi,

The first night is the one most new puppy parents worry about. Here is the short version from our guide:

- Take your puppy out right before bed.
- Keep the sleeping spot close and cozy.
- If your puppy cries, stay calm and boring.
- Plan one or two quiet potty trips in the night. Young puppies cannot hold it for a whole night.
- Expect a noisy night. It is normal, and the second night is often better.

Full guide with the setup steps: [Read: Your puppy's first night home] -> /blog/puppy-first-night-home/ (utm e2)

Larbi

---
## Email 3 (day 3): potty schedule
**Subject:** A simple potty schedule that works
**Preview:** Same spot, same routine, reward right away.

Hi,

Puppies do not understand rules about where to go. They learn from a routine. The idea:

- Take a young puppy out every 30 to 60 minutes while awake, and after every meal, nap and play session.
- Go to the same spot.
- Reward right away, while your puppy is still outside.
- Stretch the gaps slowly as your puppy grows.

The guide has a schedule by age and a sample day you can copy: [Read: Puppy potty training schedule] -> /blog/puppy-potty-training-schedule/ (utm e3)

If accidents keep happening, this one may help: /blog/puppy-wont-pee-outside/

Larbi

---
## Email 4 (day 5): biting
**Subject:** Puppy biting: pause, redirect, reward
**Preview:** It is normal. It is also trainable.

Hi,

Sharp teeth on hands and ankles feel awful, but puppy biting is normal. Here is the calm method:

1. Pause when teeth touch skin.
2. Redirect to a toy.
3. Reward gentle chewing.

Keep sessions calm, check that your puppy is not overtired, and stay consistent. Most puppies get much gentler over the first months.

[Read: How to stop puppy biting] -> /blog/how-to-stop-puppy-biting/ (utm e4)
When it eases: /blog/when-does-puppy-biting-stop/

Larbi

---
## Email 5 (day 7): crate and sleep
**Subject:** Crate and sleep: a calm routine
**Preview:** Young puppies sleep a lot. That is normal.

Hi,

Two things that help at bedtime and nap time.

**The crate.** Choose one just big enough for your puppy to stand, turn around and lie down. Make it cozy, add treats, start with short stays while you are nearby, and build up slowly. Never use the crate as punishment.

**Sleep.** According to the American Kennel Club, young puppies often sleep 18 to 20 hours a day, in many naps plus a longer stretch at night. A repeating loop of potty, short activity and rest works better than a strict clock.

[Read: Crate training a puppy] -> /blog/crate-training-a-puppy/ (utm e5)
[Read: Puppy nap and sleep schedule] -> /blog/puppy-nap-and-sleep-schedule/

If your puppy's sleep changes suddenly or your puppy seems unusually tired, call your vet.

Larbi

---
## Email 6 (day 9): essentials
**Subject:** What you really need (and what you can skip)
**Preview:** Most puppies need far fewer things than the shop aisles suggest.

Hi,

The core list fits in one shopping trip: a safe sleep space such as a crate or pen, two bowls, the same food your puppy was already eating, a collar with an ID tag, a leash, a few chew toys, a brush that suits the coat, and an enzyme-based cleaner for accidents. Everything else is a nice-to-have.

[Read: Puppy essentials list] -> /blog/puppy-essentials-list/ (utm e6)
[Print: New puppy checklist] -> /blog/new-puppy-checklist/

Some links in our guides are affiliate links. If you buy through them we may earn a small commission at no extra cost to you.

Larbi

---
## Email 7 (day 12): planner (honest pre-launch note)
**Subject:** What would help you in the first 30 days?
**Preview:** I am building a printable planner. Tell me what to include.

Hi,

I am working on a printable Puppy First 30 Days Planner: first-day and first-night checklists, a daily routine, potty, feeding and sleep logs, a biting tracker, vet notes and weekly reviews.

It is not available yet and there is no price. Before I finish it, I would like to know what would help you most. Just reply to this email with one line.

What is planned: /shop/puppy-first-30-days-planner/ (utm e7)

Thank you for reading. If you have a moment, tell me how your puppy is doing.

Larbi

---
## Checks before activating
- Test send to Larbi only; check mobile rendering, links, unsubscribe link, UTM tags.
- Confirm only people who signed up through the form receive it (privacy page).
- Replace the delivery link in email 1 with the real one used today.
- Do not activate until Larbi says so.
