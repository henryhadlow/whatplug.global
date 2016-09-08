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
- [ ] Implement type-ahead country selector
  - [x] Improve styling
  - [x] Add select box
  - [X] Use js to display select box instead of country list
  - [x] Add placeholder text
  - [x] Redesign the homepage to include two select boxes
  - [x] Add submit button
  - [x] Figure out if fields are left blank
  - [ ] Show errors if fields are left blank
  - [ ] Styling
  - [ ] Add relevancy-booster to complete-countries
  - [ ] Tidy up
- [ ] Rebrand as whatplug.global
- [ ] Make upsell items work with Amazon associates
- [ ] Take another look at Etienne’s localisation data
- [ ] Sign up for my own Amazon Associates accounts
- [ ] Check and update the list of adapters
- [ ] Uncomment the font css
- [ ] Buy domain whatplug.global
  - [ ] Update or remove CNAME
- [ ] Set up Google Apps and email
- [ ] Set up DNS
- [ ] Set up hosting with Amazon S3
- [ ] Go live!

### Later
- [ ] Optimise html, css and js
- [ ] Redesign the pages to show plugs and sockets on separate lines
- [ ] Set up Amazon Cloudfront CDN
- [ ] Make voltage work for >1 voltage
- [ ] Stop input field placeholder text including the current country
- [ ] Remove the need for demonyms
- [ ] Take a look at [Trello](https://trello.com/b/SgejFnT7/what-adapter-do-i-need) for other ideas
