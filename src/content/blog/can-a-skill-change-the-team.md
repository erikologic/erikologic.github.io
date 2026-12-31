---
title: "Can a skill change the team?"
description: 'Yes! We can deliberately design agentic workflows to encourage a particular behaviour by making it easier at the point where it matters.'
pubDate: '2026-12-30T10:00:00Z'
heroImage: '../../assets/can-a-skill-change-the-team-cover.jpg'
heroImageAlt: 'Cyclists and small autonomous robots share a roundabout built from circuit-board traces.'
---

## TLDR

**Yes, a skill can change how a team works.** We can deliberately design agentic workflows to encourage a particular behaviour by making it easier at the point where it matters.

- **Can the influence go both ways?** Gidi asks what happens downstream when AI speeds up coding. I wanted to know whether the workflows we build around agents could also change how the team works.
- **Design shapes behaviour.** Open-plan offices reduce people interactions. Roundabouts improve safety and flow. Software verticals affect coordination and emotions. Processes and incentives influence people and culture.
- **We already did this with CI.** When every deployment had to be arranged by hand, we bundled changes into bigger PRs. Once merges deployed automatically, small PRs became easier to ship and our habits changed.
- **Look for baselines worth borrowing.** `/grill-me` makes it easy to get your assumptions challenged before you start coding. Roundabouts offer a useful analogy for practices that can travel, provided you understand how they work and where they fit.
- **See what actually spreads.** I recognised telemetry patterns from `/observe-code` in a colleague’s PR. They’d never used the skill and couldn’t tell me how we’d use those lines in production. Had my skill worked?

---

Few weeks ago I opened LinkedIn, which I usually avoid because bad vibes. But every now and then something interesting pops up.  
This time, an article from Gidi Meir Bravo-Rose about [sewages and LLMs](https://gidi.io/agentic-extreme-programming/2026/11/23/mind-the-plumbing/)... jokes apart the introductory parallelism is interesting and the rest of the article is a very good read.  
> LLMs are a great tool to optimise locally certain phases of the development pipeline, with the risk of putting pressure downstream in unforeseen ways. The solution is to build on top of strong foundations and don't overstress locally, but try to distribute the improvements equally along the whole system. Gidi proposes his framework to do so.

This is cool! It makes sense. Can the influence go both ways, though? Can we deliberately design an agentic workflow to help a team adopt a specific practice by making it easier to follow at the moment it matters?  
That's what I asked Gidi in the comments, I promised to come up with a long form answer - then basically disappeared cause... life...

Meantime, I asked around. [Vittorio](https://www.linkedin.com/in/vittorio-guerriero/) pointed me to [Agentic Continuous Delivery (ACD)
](https://beyond.minimumcd.org/docs/agentic-cd/). Admittedly, I still need to dive into it properly, though it looks very interesting, and in line with Gidi's argument:
> Before you accelerate development with AI, improve everything around development. AI compresses the time it takes to write code, which exposes the real constraint: the coordination, quality process, and delivery architecture around the code.

On their website a quote can be forund from "as early as" September 2025 DORA report:
> "AI magnifies the strengths of high perfoming orgs and the dysfunction low-performing one".

Similar concepts can also be heard on Dave Farley's [Modern Software Engineer](https://www.youtube.com/c/ContinuousDelivery) YT channel videos.  

So, while agentic systems are reshaping the industry, there is growing evidence that it still matters for teams to understand and apply good engineering practices. Those practices shape the workflows we build around agents and help improve the code they produce. Failure to do so comes with a great risk of highlighting the bottlenecks that were already existing.

Is the opposite true? Can good team practices emerge from controls applied to the agentic system itself? Can a skill change the team?

## A digression on Sociotechnical Science and Behavioural Architecture

I was surprised that a few people I spoke to questioned whether a technical system could influence human behaviour at all.

Since discovering Nick Tune's sociotechnical systems talks on YouTube, I understood and got fascinated by how systems (processes, software, etc) and teams are affected by each other.  
> One of the main core message is that poor systems architecture boundaries create cross-team coordination bottlenecks that slow delivery down, adding unnecessary complexity and frustrations. Framing it positively, software architecture and organizational structure must be explicitly designed around end-to-end business value streams to maximize flow and motivation.  

How these dynamics between technical systems and human behaviours are even possible? How weird no?  
Well, there are examples in our everyday life of "technical" elements that affect human behaviours.  
It wasn't long ago that high street shop and bridges were implicitly designed to offer less-lucky humans some kind of shelter, until "homeless studs" became the norm:

![Anti-homeless bolts on a doorstep in Marseille](../../assets/500px-Boulons_anti-sdf_sur_un_perron_(Marseille,_France).jpg)\
_By DC - Own work, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Special:Redirect/page/15887655)._  

This is one of the most common example of Hostile Architecture, a very explicit form of Behavioural Architecture, an interdisciplinary approach that studies how design elements affects human decisions and ultimately the long term human dynamics associated with a particular environment.  
At a high level, Behavioural Architecture operates on the frictions (things that make actions harder) and the affordances (things that make actions easier) of physical elements to maximise for the desired behaviour.  
_Interesting to note that these interactions are dynamic [e.g. different crowd size reacts differently to the various architectural elements](https://www.oasys-software.com/case-study/crowd-modelling-for-the-brisbane-showgrounds-redevelopment/), designers do need to consider these dynamics - which ties back to the arguments from Gidi and Agentic Continuous Delivery._

This methodology is not bound to the physical world. [Consultancy firms](https://engaginglab.com/en/blog/behavioral-architecture/) are pitching engineering organisational systems to influence human behaviour, rather than relying on training, motivation or cultural change alone.
> Behavioural architecture (in the context of an organisation) is the intentional design of organisational systems, processes, incentives and environments to influence people's behaviour.  
> Engaginglab's proposition i.e. is that organisations already shape employee behaviour through processes, incentives, defaults and feedback mechanisms, but mostly unintentionally. These mechanisms can be systematically analysed to identify unintended behavioural consequences, and deliberately redesigned to produce desired behaviours.

## CI vs humans

Why this digression? Because I have strong evidences, based on literature but also direct experience, that similar concepts can be applied to sociotechnical systems tipical of software development.

A few years ago I was on a team having roughly one or two P1s a week. Deploying to production required manual approval. Pre-prod was unreliable because people deployed to it manually and sometimes tweaked it to test their changes. You could lose hours debugging a failure caused by a tweak somebody forgot to undo. Or you could wait even days for someone else to finish using the environment. It was stressful, a terrible experience for navigated professionals and even more complicated for "rookies".

Bigger PRs felt like a sensible choice. If testing meant arranging another manual deployment, why wouldn’t you put the whole feature in one PR? Of course, that also made reviews harder, merge conflicts more likely, and production failures harder to diagnose.

When we finally got some time to analyse the situation and fix it, we agreed the root cause being those manual processes, and eventually the CI should deploy to production automatically. I argued to start from the human side: few training sessions, then give the team time to change how we test and ship, then change the system. The tech lead and ML lead wanted to flip the switch. They won the vote, and a month later we switched to automatic deployments. I expected a bumpy few weeks.

And I was sooo wrong! Once merging meant deploying, people got a lot more careful about what they tested before merging. PRs got smaller because landing a change took less coordination. Feature flags let us land work before exposing it, and observability helped us see what happened once it was running. People took that month period as a last chance to adapt and they skilled up. I would love to be honest about any downsides, but I don’t remember any I’d been bracing for.

## Behavioural science analysis

So what had happened?

The team (humans) regularly interfaced with a system (the CI) to deliver their work, system which was initially implicitly designed to apply frictions to the desired behaviours (small PRs requiring more reviews and more perceived coordination, leading to questions like "why don't you just open a bigger PR with the whole feature in it?") and affordances to the undesired behaviours (long PRs with less perceived coordination but then stalling on pre-prod and developing a culture of manual testing in that env, leading to more usage of pre-prod for manual testing via manual deployments or locking the pipeline).  
The leads called for an architectural reshape, putting frictions (automatic deployments adding failure anxieties leading to the reliance of more "shifting left" testing strategy) and affordances (small PRs faster to review and to land directly in prod, using increased reliance on feature flags and observability so that more features could be tested in parallel in different environments) in the right places, which ultimately led to the desired behaviours being adopted by the team in a matter of a few weeks (urging people to experiment with the new approach _"while they could"_).  

I argued for an initial soft architectural reshape (training, etc), which probably would have been the equivalent of a wet floor sign at any McDonald during the 7PM rush :D.  
The leads deployed the equivalent of "homeless studs" triggering a behavioural change basically overnight.

## Accelerate

The above is a textbook Accelerate case, which is one of those seminar book that I think anybody in Software Development should absorb at some point.  
At the core, Accelerate + Dora reports are a multi-year study about the interactions of technical patterns with the product and the people both in front and behind it.  
The central finding is that speed and stability can improve together. By itself, that has been quite a revolutionary finding, but I was equally blown away by the correlation of UX and DX, culture, and churn and motivation.  

On Accelerate Chapter 3 they wrote:

> Our research shows that Lean management, along with a set of other technical practices known collectively as continuous delivery (Humble and Farley 2010), do in fact impact culture.

This graph roughly summarise their research:

![Acceleate research graph showing Lean and CD contibutes to organisational cultural changes](../../assets/accelerate-research.png)

As we can see, technical practices (Lean and CD) have a direct impact on burnout and identity.  

Honestly, what the book doesn't solve is the question of causality: do these practices improve culture, or do good culture teams adopt these practices?  
Here, I heard contrasting feedbacks. My understanding is that there are no silver bullets, these practices need to be well understood to be applied in the right context, but the evidence I shared suggests there are technical levers the leadership can pull to influence both the product and the people.

## Enter the agentic era

I started this article presenting evidence for good organisational processes improving the quality of the AI output, and asking if the opposite is true as well.  
In the CI example above, a one-liner change in the a Github Actions yaml config triggered an organisational transformation.  
Can harnesses engineering offer similar opportunities?
Are there any frictions and affordances design elements in our agentic system so that the human behaviour can be improved for the good?  

## Grill for the win

I asked recently to my team mates "Do you think the /observe-code skill I developed produced any change in the way you relate with software running in production?".  
One response was very interesting.  
[Franco Massimino](https://www.linkedin.com/in/franco-massimino-151766103/): _"Not sure about that one yet, but the Matt's /grill-me skill you introduced with the team is deeply affecting the way I kickstart a task and develop in general. While going through the many questions that the agent starts asking, there are many things that come out which I haven't thought of, or connected, so in general it makes me more confident that the implementation I will eventually propose in a PR is a greater quality piece of work than what I could have done without that skill. I can't stop using it now that I've found it!"_.

I can tot relate! If you haven't, you should give [/grill-me](https://www.aihero.dev/skills-grill-me) a try!  

That also sounds like a yes to my question: one skill for example can improve alignment of the developer/agent pair to the team/project mission, while reducing the developer anxieties re the delivery quality.  
Our team is developing its agentic workflow. We are discussing about having that skill automatically triggered when a ready-to-implement ticket is assigned to a developer (and eventually, a cloud agent) **introducing an affordance for developers to get a better alignment with the agentic system before starting the implementation phase of a task.**  
As all things agentic, there is no determinism, so we are far from the hard architectural elements as seen above.

BTW, that response got me even more curious..  
I have developed the /observe-code skill, among things, specifically to give fellow teammates more confidence about the code running in production. But, actually, most impact collected so far was due to a skill (a process? an architectural design element?) that we imported from elsewhere.

Where this leads?  

## Agile vs agile

I'm well aware that agile is written in lowercase, and there aren't silver bullet solutions in software because most of the challenges each team is facing are unique to the "internalities and externalities" that the team needs to navigate.  
Therefore I wasn't surprised when [Peter Van Olsen found hard to grok superpowers](https://www.petervanonselen.com/2026/05/23/i-didnt-grok-superpowers/):
> "It defaulted to choices I wouldn’t have made and actively got in the way of what I was trying to do. Superpowers isn’t wrong about what it does... It’s wrong about when, at least for me".

We had a chat about it, we shared similar findings with [nWave](https://github.com/nWave-ai/nWave), and his take is to treat most of artifacts out there as an interesting blueprint to create your own solution adapted to your necessity and processes. Though he admits that Matt Pocock's skills hit differently:
> ".../handover... almost a one-to-one fit with something I was already doing manually... It clicked instantly because it named a practice I already had".

That was easy.

> "/improve-code-architecture... The skill picks up structure briefly and then puts it back down. It doesn’t replace the conversation, it informs it. That’s the opposite of what superpowers did to me."*  

One question I have now is when we run `npx add skills ...` what are we doing?  
Are we importing external processes? And is that a pragmatic choice, or the start of Secure Agentic Framework for Enterprises TM?

## Open plan offices and roundabouts

Let's go back to Behavioural Architecture and look at another couple of examples...

Open plan offices started in the Germany 50s as a mean to encourage collaboration and flatten hierarchies.  
Silicon Valley took the concept in 2000s and obviously every new cool software team around the world had to had their own. Walkman being out for 2 decades, strangely it wasn't noticed that the increased noise levels would force people to work with their headphones on, leading to a [drop up to 70% of F2F collaboration](https://royalsocietypublishing.org/rstb/article/373/1753/20170239/30408/The-impact-of-the-open-workspace-on-human)!

![Red and green Kuando Busylights mounted on monitors in an open-plan office](../../assets/kuando-open-office.webp)

_So we installed traffic lights to tell people when to talk to each other. Nobody could see this coming!_ [Photo from Kuando](https://busylight.com/).

Roundabouts are a different story: [_converting junctions to roundabouts is associated with an average reduction of fatal accidents of about 65% and a reduction of injury accidents of about 40% [cit.]_](https://pubmed.ncbi.nlm.nih.gov/28064101/).  
Roundabout have their failures mode too though: some designs can increase the danger for pedestrians and cyclists, design elements that manipulate flow speed need to be respected ([or they risk to be worst then junctions](https://www.mirror.co.uk/news/uk-news/confused-drivers-using-uks-worst-29069432)) or sometimes they can just be overcomplicated (like [the Paris Arc de Triumphe roundabout where insurer defaults to 50/50 responsibility!](https://www.ricksteves.com/watch-read-listen/read/articles/circling-in-on-paris-arc-de-triomphe)).

What's the point here?

There are no silver bullets, and copy catting practices for the sake of it can lead away from the desired outcome.  
But, roundabouts are a good evidence that baselines exist, though even the most succesfull baseline designs need to be fully understood before being adapted to the problem at hand.  
_Yeah no sh** Sherlock!_  

## Baselines

When we made deployments automatic, a small PR suddenly made a lot more sense. With `/grill-me`, the cost of surfacing an assumption before writing code went down. In both cases we changed what was easy to do at a particular moment in the work.

So my answer is yes. **We can deliberately design agentic workflows to encourage particular human behaviours.**

Now, could we borrow a design from another team and reasonably expect a similar outcome? This is where I think the roundabout analogy gets interesting.

Take `/grill-me`. My candidate for a reusable baseline is the practice of having someone challenge your assumptions while changing your mind is still cheap. Matt’s skill gives us a way to try that. 

But how can we tell when importing a skill helps and when it gets in the way?

> "Skills are compressions of patterns, and a compression is only useful at the point in your practice where you’ve learned enough pattern recognition to know which compressions are yours".  

I think this quote from that Peter's post holds a partial answer to it.  
Alignment is a process that, implicitly or explicitly, we all have been going thorugh in recent years while developing with agents.  
`/grill-me` surfaces that pattern.

## Abstracting away from observability

Going back to my original question about `/observe-code`. I’d written the skill to help my teammates feel more confident about the code we run in production. So I asked around. Another colleague told me they’d never used it. We opened one of their recent PRs and there they were, a few lines of telemetry I recognised from the skill. They’d seen similar lines elsewhere in the repo and assumed the agent was just copying an existing pattern. I asked what we could do with those lines in production. They couldn’t tell me.

I came off that call with mixed feelings. The observability pattern I wanted was spreading through the codebase. The understanding of how to use it hadn’t travelled with it.

So, had my skill worked?

_This article is quite huge already so the follow up in [What are we optimising our teams for?](/blog/what-are-we-optimising-our-teams-for/)_
