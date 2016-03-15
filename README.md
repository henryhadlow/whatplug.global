# whatadapterdoineed.com / .co.uk / .eu

The frontend is built on jekyll and will be hosted on Github Pages

## Set up

* `rbenv install` – if this doesn't work, [install rbenv](https://github.com/rbenv/rbenv/#homebrew-on-mac-os-x)
* `bundle install` – if this doesn't work, `gem install bundler`

## Running the app

`jekyll serve --host=0.0.0.0`, then browse to [localhost:4000](http://localhost:4000)

## What's going on?

[Jekyll](http://jekyllrb.com/docs/home/) is a static site generator. It takes the files and folders in the root of this project, processes them and outputs into `_site`.

## To do

### Page layouts
- [ ] 'You need an adapter'
- [ ] 'You don't need an adapter'
- [ ] Sometimes
- [ ] Several

### Logic
- [ ] 'You need an adapter'
- [ ] 'You don't need an adapter'
- [ ] Sometimes
- [ ] Several
  - [X] Export upsell image for web
  - [X] Tidy up typography
  - [X] Make plug and socket images work on mobile
  - [X] Redraw plugs and sockets with outline shapes (expand)
  - [X] Choose a font
  - [X] Typography on mobile
  - [X] Make layout work for upsell
  - [X] Remove space above svgs
  - [ ] Make layout work for two sockets at 320px
  - [X] Add upsell items to _data
  - [ ] Make dragscroll functionality dependent on having enough items
  - [ ] Make voltage work for >1 voltage

### Housekeeping
- [X] Conform to html5 boilerplate
- [ ] scss reset, etc
- [ ] Favicons
- [X] Remove rss functionality
- [X] Google Analytics tracking?
