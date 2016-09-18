# whatplug.global

'You need an adapter to use plugs from the UK in Tuvalu'

## Set up

* `rbenv install` – if this doesn't work, [install rbenv](https://github.com/rbenv/rbenv/#homebrew-on-mac-os-x)
* `bundle install` – if this doesn't work, `gem install bundler`

## Running the app

`jekyll serve --verbose --incremental --host=0.0.0.0`, then browse to [localhost:4000](http://localhost:4000)

**This will take upwards of 40 minutes** for the complete list of countries.

## What's going on?

[Jekyll](http://jekyllrb.com/docs/home/) is a static site generator. It takes the files and folders in the root of this project, processes them and outputs into `_site`.

## Pushing to s3

`s3_website push --force` – s3_website doesn’t handle large lists of files very well

## To do

- [x] Tweak no-js journey from homepage
- [x] Improve feedback email content
- [x] Optimise html, css and js
- [ ] Add alias for Sao Tome and Principe
- [ ] Randomise the placeholder text using js
- [x] Update Amazon Associates IDs
- [x] Add upsell image width and height
- [ ] Check the plugs and sockets against Lonely Planet’s data
- [x] Add 'country' to the name field thing
- [x] Add `label` to `input` fields
- [x] Fix the fact that Ireland doesn't show up first in the placeholder
- [x] Change the copyright to What adapter do I need Ltd
- [x] Randomise the placeholder text using js
- [ ] Take another look at Etienne’s localisation data
- [ ] Sign up for my own Amazon Associates accounts(?)
- [ ] Check and update the list of adapters
- [ ] Redesign the pages to show plugs and sockets on separate lines
- [ ] Make voltage work for >1 voltage
- [ ] Design the 404
- [ ] Improve the meta descriptions
- [ ] Take a look at [Trello](https://trello.com/b/SgejFnT7/what-adapter-do-i-need) for other ideas
