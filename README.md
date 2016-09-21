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

- [ ] Improve the meta descriptions
- [ ] Design the 404 – basically the homepage again
- [ ] Redesign the pages to show plugs and sockets on separate lines
- [ ] Add fancy adapters and other upsell items
- [ ] Take another look at Etienne’s localisation data
- [ ] Sign up for my own Amazon Associates accounts(?)
- [ ] Check and update the list of adapters
- [ ] Make voltage work for >1 voltage
- [ ] Take a look at [Trello](https://trello.com/b/SgejFnT7/what-adapter-do-i-need) for other ideas
