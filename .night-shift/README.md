# Why this fork exists

A demo for the WeMakeDevs Night Shift hackathon: [Graveyard Crew](https://github.com/afreenorbit/night-shift) retires one
real feature toggle, `ft_probate_fee_increase_2026`, from HMCTS's MIT-licensed app.

- The code and tests are HMCTS's own. Only this folder, `night-shift.config.json`, the workflow and
  `.sonarcloud.properties` were added to run the crew.
- The approval is the demo owner's. HMCTS's real LaunchDarkly settings are private, so "on" is an assumption, not their
  production state.
- Nothing here is sent to HMCTS, and this fork is not affiliated with them.
- SonarQube Cloud analyses this fork automatically, so its gate here has no coverage figure. GitHub Actions runs HMCTS's
  unit tests.
