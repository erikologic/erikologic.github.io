---
title: "What are we optimising our teams and systems for?"
description: 'The desirable direction is increasing AI autonomy without decreasing human agency and curiosity.'
pubDate: '2026-12-30T11:00:00Z'
heroImage: '../../assets/what-are-we-optimising-our-teams-for-cover.jpg'
heroImageAlt: 'An engineer observes an automated electronics assembly line while colleagues inspect equipment and components at a QA bench.'
---

## TLDR

Writing this article I learned would optimise for preserving human agency, epistemic independence, curiosity and the capacity to redirect the system. I’d also design the organisation so engineers have the desire and opportunity to exercise those capabilities.

Every so often, ask yourself this question.
> As our system becomes more capable, are we becoming more capable of understanding and directing it, or merely more capable of using it?

- **A practice can spread without the understanding behind it.** I recognised telemetry patterns from `/observe-code` in a colleague’s PR. They couldn’t tell me how we’d use those lines in production.
- **Successful automation can change what people check for themselves.** A friend saw reviewers scrutinise PRs less as the automated reviews got better. I used a pre-mortem to think through where that could lead and looked to medical screening for parallels, though the results are not that obvious.
- **The work can shift upstream.** Ed has delegated part of the product engineering process, investing more time asking why an agent produced bad code and improving the feedback that might catch it next time. That takes judgement of its own.
- **Skill atrophy is not inherently bad.** The real problem is when engineers lose the ability to understand, evaluate or intervene in the consequences of something they have delegated.
- **Avoid epistemic dependency.** The risk grows when we depend on the agent to tell us what counts as success.
- **Design for curiosity.** The human contribution moves from solving problems towards questioning the problem space itself. Losing epistemic curiosity is the real danger.
- **Autonomy and human control are not opposites.** The desirable direction is increasing autonomy without decreasing human agency.
- **Put hard gates around the things that determine what the agent can do and how we can observe and judge it.**
- **Don't optimise away the interesting parts.** If every hour saved goes into closing more tickets, the team can ship more while having less time to understand why the same problems keep coming back.

---

In [Can a skill change the team?](/blog/can-a-skill-change-the-team/), I demonstrated that agentic technical systems have the capacity to steer human behaviour, ideally towards desired positive outcomes.

I ended the post by looking at the impact of my `/observe-code` skill on the team. A colleague had opened a PR with telemetry but couldn’t tell me how we’d use it in production. They’d never used my `/observe-code` skill directly, so the agent seemed to have picked up the pattern from the repo.

We talked through how we could use those lines to debug a problem. And we agreed it would be interesting to give an agent the same guidance during a debugging session, when there’s an actual problem to solve.

I brought it up at our retro. Most of the team felt we were moving up a level of abstraction. The more we focus on the system that delivers the code, the less we focus on the details of the code itself. I wasn’t quite convinced. We still care a lot about the code, and I personally wouldn’t want to abstract myself away from observability. But I had little evidence, so I didn’t insist.

In the meantime, I added instructions to the skill so a debugging agent could use those telemetry patterns in production. In hindsight, maybe the team was right. Maybe only the agents writing and debugging the code and the people championing observability need to know those details.

What stuck with me is that **when we adopt an agentic workflows, we’re also deciding which parts of engineering our team gets to practise, and therefore skill-up, every day.**

## Abstracting away from review

Chatting with another friend about what happened with my skill, and the article I'm writing, I learned about their PR review system. They have developed a mixture of deterministic checks (linting, tests, etc.) and agentic checks run by seven or eight agents with different areas of expertise. For an engineer with the curiosity and the time, there are learning opportunities in every PR. My friend’s feedback was kind of bleak, though. *"Apart from the obvious AI inconsistency, I have found that the more we try to make the automated reviews work well, the more people trust them, the less meaningfully they think about it"*.

TBH, this isn’t the first time I’ve heard of agentic PR review leading to more rubber-stamping.
So I found myself asking again...

## /review GenAI pre-mortem

One afternoon I was bored, and so I decided to use this PR review story to see how good LLMs are at running pre-mortems.

I sent the same prompt to five fresh agent sessions. I asked how a team’s behaviour might change in the weeks, months and years after introducing an agentic PR review system.

> - **Weeks — Behavioural adaptation.** Developers submit PRs earlier, perform less self-review, experiment more and become increasingly comfortable modifying unfamiliar code. Human reviewers gradually substitute independent scrutiny with the agent's judgement.
> - **Months — Second-order effects.** Human approvals become ceremonial, perceived ownership of technical decisions weakens, and informal knowledge transfer and mentoring decline. Individual autonomy increases alongside collective dependency on the agent. Management absorbs productivity gains into higher delivery expectations, while bottlenecks move towards product decisions and organisational coordination.
> - **Years — Organisational transformation.** Human approval moves towards intent, architecture, constraints and business outcomes. Technical gatekeeping loses value, engineering seniority is redefined, and PRs potentially become obsolete as approval mechanisms.  

All five responses identified essentially the same paradox. **Technical quality and engineering throughput can improve while collective understanding and independent human competence are at risk of deteriorating.**

What makes this scenario particularly interesting is that these unintended consequences emerge from the PR agents success: by changing the cost, friction and perceived risk of certain actions, the agentic workflow changes human behaviour, which in turn reshapes the organisation.

This scenario echoes what colleagues have shared with me and what I’ve read elsewhere.

## Evidence from other domains

I asked the LLMs for parallels in other domains.
> Interestingly, similar behavioural dynamics have already been observed in AI-assisted medical screening. The [MASAI trial](https://pubmed.ncbi.nlm.nih.gov/41620232/) demonstrated that AI-assisted breast cancer screening can improve detection sensitivity while reducing radiologists’ workload by 44%. However, a [2026 study](https://doi.org/10.1148/radiol.252590) found that when AI failed to flag a cancer, human detection rates dropped from 71% to 39%, with eye-tracking revealing reduced visual scrutiny. Similarly, a [2025 study published in The Lancet](https://doi.org/10.1016/S2468-1253(25)00133-5) found that clinicians’ unaided adenoma detection rates declined by approximately 21% after just three months of routine AI use. Conversely, [another study](https://doi.org/10.1007/s00464-025-11890-3) found that clinicians trained with AI subsequently achieved higher detection rates even without AI assistance.  
> These findings lend empirical support to several of the behavioural mechanisms identified in the pre-mortem, while suggesting that human deskilling is not an inevitable consequence of AI adoption. Rather, how AI is integrated into a workflow may determine whether it reinforces or gradually erodes human competence.  
> Another factor worth considering in the medical context is decision fatigue. A [2025 systematic review](https://doi.org/10.1080/17437199.2025.2513916) found evidence, although mixed, that the cumulative cognitive burden of clinical decision-making can influence diagnostic and therapeutic decisions. Research on [cognitive demand avoidance](https://doi.org/10.1037/a0020198) also suggests that humans naturally favour less cognitively demanding courses of action, while a [systematic review of automation bias](https://doi.org/10.1093/jamia/ocw105) links increased reliance on automated recommendations to the cognitive effort required to verify them. This suggests that clinicians may increasingly rely on AI not solely because they trust its judgement, but also because it offers relief from the cognitive burden of repeatedly exercising their own.

## A behavioural science perspective

That brought me back to behavioural science.
> We are increasingly deploying systems with an explicit affordance to improve product quality and an implicit affordance to reduce the cognitive effort humans need to invest in understanding how that quality is achieved.  

I felt nervous about this realisation and poked my agent a bit more.  
*“ChatGPT says”* there are two risks worth highlighting.

- **Technological uncertainty.** Can we reliably trust the system's output?
- **Behavioural adaptation.** Does using the system progressively undermine our ability to determine whether its output is trustworthy?

The medical screening examples illustrate both risks.  
By observing technology advancement, I would de-prioritise the first one.  
Though, the following hits particularly harder when the review agents are helping to build the agentic system itself:
> We are designing systems that reduce the incentive to exercise precisely the competencies that make their safe delegation possible.

## What’s Ed up to?

[Edward Blackburn](https://www.linkedin.com/in/edwardjblackburn/) shared their experience. They are using a setup with feedback and feedforward sensors, inspired by the work of [Birgitta Böckeler (ex-ThoughtWorks)](https://martinfowler.com/articles/harness-engineering.html). Here’s how Ed describes it.
> "The beauty of this is that we can use evals to see how well both the doctrine and the sensors work, and make them better. We’re seeing better code, and the doctrine needn’t be War and Peace. Frontier models already know what we’re talking about. As for how this has changed the way I work, I find myself thinking much more about what makes good code, how we test it and how we can teach the system to uphold those standards. I spend less time policing them. What’s changed for me is that I’m spending more time building the feedback loops than working within them. When I see bad code, I look upstream. Was the model poorly guided, or did we fail to catch something? I’d rather fix the loop than fix the code. I wonder what that means for the role of the software engineer more broadly."

What I find particularly interesting is how Ed’s work changed after they deliberately put ideas from Birgitta’s article into practice.

It wasn’t clear to me whether they still use PRs. That got me wondering what would happen if we went “Extreme Agentic” and let the agent *cook* as much as possible. What would be left for humans to do?


## Designing for curiosity

I tried a similar pre-mortem with [`/grill-me`, Matt Pocock’s skill](https://www.aihero.dev/skills-grill-me). It turned into a long chat about how agentic systems might evolve and how we could design them to shape behaviour. Here’s where I landed.


### Skill atrophy is not inherently bad

We don't necessarily want engineers who can work without AI. **We want engineers who can steer and intervene in systems that run autonomously.**

Losing a skill can be a perfectly reasonable consequence of moving up a level of abstraction. Yesterday nobody was worrying of most engineers incapacity to code their own garbage collection. The problem is not that engineers stop doing something. The problem is when they lose the ability to understand, evaluate or intervene in the consequences of something they have delegated.

### The danger is epistemic dependency

We can delegate writing code, and often some of the reasoning that goes into it. **The risk grows when we also depend on the agent to tell us whether the result works and what counts as success.** That’s a form of epistemic dependency, the system producing the evidence we use to judge it.

Imagine an agent that writes the code, designs the tests, interprets the results, and reports that everything is going well. It could do each of those things competently and still miss a problem its tests were never designed to catch. If the team comes to rely on that report, it can gradually lose the ability to discover those blind spots for itself.

This can happen without deception, malicious behaviour or even particularly significant hallucinations. The system can simply have blind spots that humans gradually stop having the capacity to discover. That's a deeper problem than whether engineers remember how to write code.

**The capability worth preserving is the team’s ability to check what the system tells them against independent evidence and to question what it treats as success.**

### Curiosity might be more important than passion

An engineer doesn't necessarily need to be passionate about every system they maintain. They can be professional, conscientious and perfectly competent without being emotionally invested in their work.

**Losing epistemic curiosity is potentially much more dangerous.** By epistemic curiosity, I mean the desire to understand why things happen, whether something is actually true, and what remains unknown.

Imagine two engineers working with an autonomous agent. One checks that the tests passed and the ticket can be closed. The other also asks why the agent chose that approach, what surprised it, what the tests missed, and what evidence would change their mind.  
Both engineers might ship equally well for years. Over time, though, they’re building different capabilities. One gets better at operating a system whose decisions grow harder to explain. The other builds an understanding they can draw on when the system behaves unexpectedly or needs to change.

### Curiosity is not everything

A genuinely curious engineer can lose control of a system that moves too fast, hides too much, or is so tightly coupled that any intervention risks breaking something else. 

There is also a risk in trying to mandate curiosity. If you turn intellectual engagement into a compliance requirement, you might actively destroy intrinsic motivation. I would rather give people time, interesting problems, freedom to experiment, access to evidence and permission to challenge the system.

### Design for curiosity rather than compliance

Instead of primarily forcing humans to participate in implementation, I would create mechanisms that keep them intellectually engaged with the evolution of the system.

**Instead of forcing an engineer to participate in every ticket, have the agent surface things that are genuinely surprising.** An agent might report that three unrelated changes had to work around the same architectural constraint, and that it couldn’t establish why the constraint existed. That gives the team a concrete question to pursue. Engineers also need room to investigate work that looks routine, because the agent can only flag the anomalies it recognises.

This is where interrogability matters. **Explainability is what the system can tell you about a decision. Interrogability is your ability to check whether that explanation holds up.** Can you follow the traces, see what changed, compare the account with what happened in production, and run an experiment that could prove it wrong? Independent checks, a safe place to experiment and time to follow a hunch make those questions practical.

The most valuable questions may be the ones the workflow was never designed to ask. A checklist can remind an engineer to check for backwards compatibility. An engineer looking across a month of successful tickets might ask why those tickets keep appearing. Maybe the subsystem should be removed. Maybe an internal process is creating avoidable work. Maybe the team is measuring the wrong outcome. **The human contribution moves from solving problems towards questioning the problem space itself.**

As agents get better at solving the problems we hand them, engineers can spend more time deciding which problems are worth solving and changing the rules that keep generating the others. That depends on the team actually keeping some of the time automation frees up for investigation.

### Autonomy and human control are not opposites

I wouldn't design the system to minimise AI autonomy. **I would design it to maximise AI autonomy while preserving meaningful human agency. The desirable direction is increasing autonomy without decreasing human agency.**

An agent could pick up a ticket, plan the work, write and deploy the code, and investigate failures on its own.

As that autonomy grows, **what concerns me is whether engineers still retain the ability to form their own hypotheses about what’s happening, question what the system is optimising for, and spot problems its checks were never designed to catch.** They also need the authority to change the rules or intervene when their understanding turns out to be wrong.

Human agency is not the number of human actions in a workflow.  
A human clicking an approval button fifty times a day might have considerably less agency than someone who intervenes once a month but can meaningfully change how the entire system operates.

**Consider also decision fatigue.** If an engineer is constantly asked to approve or reject the agent’s decisions, they may become less discerning over time. If they’re only asked to intervene when something seems off, they may be more likely to notice when it is.

### The system that builds the system

We can think about the systems we build in terms of four layers.

1. *Reality*. What did users experience? What effects did the system have in the world?
2. *Software*. What did we build, and how did it behave internally?
3. *Engineering system*. How did we build the software?
4. *Governance*. How did we decide what to build, which constraints to set and what counted as success?

Traditionally, engineers have spent most of their time at the second layer (though I prefer organisations that involve me in the first and last layers too). Agentic engineering is shifting more of our attention to the third, where we design the workflows and tools that build the software. Over time, agents will likely automate parts of that layer as well. **The question is whether humans retain meaningful influence over the objectives, constraints and interpretation of outcomes across all these layers, and critically a connection to the first one that isn't entirely mediated by the others.**

### Where to put the boundaries?

I’d put **hard gates around the things that determine what the agent can do and how we can observe and judge it. The system can become increasingly autonomous inside its authorised operating envelope while the mechanisms that define, observe and constrain that envelope remain independently governable.** Changes to its permissions, objectives or governing policies should require explicit authorisation. Changes to critical evals should get independent review, and consequential work should be verified independently of the system that produced it. Consequential actions should also leave evidence outside the agent’s control. Authorised people need a way to suspend execution, investigate what happened and recover independently of the system they’re trying to recover. Those controls give the team the means to act on what it discovers.

### Optimising away the interesting parts

**Organisations tend to use productivity improvements to increase output rather than create intellectual freedom.**

Suppose AI frees engineers from 80% of their implementation work. Where does that time go?  
A team rewarded for closing more tickets will likely take on more of them. Engineers might spend the day coordinating agents, reviewing their output and handling exceptions. The organisation ships more, while engineers have less time to investigate why the same problems keep coming back.  
The same gain could give engineers room to follow an anomaly, run an experiment, rethink a design or improve the system that builds the software.  

The same technological improvement can produce either future. The difference is organisational design and incentives. **If every efficiency gain is converted into more tickets, engineers might become less intellectually engaged despite having access to the most intellectually powerful tools they've ever had.** That's not necessarily a failure of AI. It's a failure of how the organisation allocates the capacity AI creates.

## My overall position

There’s some irony in writing about epistemic independence while using GenAI to think through the future of GenAI-assisted engineering. The pre-mortems gave me plausible scenarios to think through. Whether those scenarios play out in practice is an open question.

Also, I feel a different kind of ownership over these ideas. I don’t think I’d have arrived at them without GenAI, but AI-whispering is an art in its own right.

In general, there is growing evidence that the industry is getting close to the moment where keeping human associated with a concrete task offers diminishing returns. While writing this article I started wondering what a post-HITL world would look like, how we should design organisations and systems for it and with what incentives.  

I would not optimise for keeping humans in the loop, keeping engineers good at coding or minimising dependency on AI.

**I would optimise for preserving human agency, epistemic independence, curiosity and the capacity to redirect the system.**

Allow the AI to become more and more capable, to execute independently, and eventually to develop the systems that develop other systems.  
But design the architecture so that humans retain the means to investigate, challenge, interrupt and redirect what is happening — and design the organisation so that engineers have the desire and opportunity to exercise those capabilities.

Perhaps the most important question to ask periodically is not whether the engineers could still build the software themselves, but it is:  
> As our system becomes more capable, are we becoming more capable of understanding and directing it, or merely more capable of using it?

Those trajectories can diverge for a very long time before anyone notices.
