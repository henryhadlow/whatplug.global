# whatplug.global

'You need an adapter to use plugs from the UK in Tuvalu'

## Set up

* `rbenv install` – if this doesn't work, [install rbenv](https://github.com/rbenv/rbenv/#homebrew-on-mac-os-x)
* `bundle install` – if this doesn't work, `gem install bundler`

## Running the app

`jekyll serve --host=0.0.0.0`, then browse to [localhost:4000](http://localhost:4000)

## What's going on?

[Jekyll](http://jekyllrb.com/docs/home/) is a static site generator. It takes the files and folders in the root of this project, processes them and outputs into `_site`.

## To do

### For MVP
- [x] Implement type-ahead country selector
- [x] Rebrand as whatplug.global
- [x] Make the globe emoji logo depend on the country location
- [x] Make upsell items work with Amazon associates
- [x] Prevent user navigating to /from/x/to/x from the homepage
- [ ] Prepare to go live!
  - [x] Switch to using system fonts instead of loading Roboto
  - [ ] Swap the test countries for the real countries
  - [x] Tweak the headline to cover partial matches
  - [ ] Buy domain whatplug.global
  - [ ] Update or remove CNAME
  - [ ] Set up Google Apps and email
  - [ ] Set up DNS
  - [ ] Set up hosting with Amazon S3

### Later
- [ ] Take another look at Etienne’s localisation data
- [ ] Improve the meta descriptions
- [ ] Sign up for my own Amazon Associates accounts(?)
- [ ] Check and update the list of adapters
- [ ] Optimise html, css and js
- [ ] Redesign the pages to show plugs and sockets on separate lines
- [ ] Set up Amazon Cloudfront CDN
- [ ] Make voltage work for >1 voltage
- [ ] Stop input field placeholder text including the current country
- [ ] Remove the need for demonyms
- [ ] Take a look at [Trello](https://trello.com/b/SgejFnT7/what-adapter-do-i-need) for other ideas
