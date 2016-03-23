# Generate country pages and combinations from countries.yml:
# - /from/country
# - /to/country
# - /from/country/to/country
# Adapted from github.com/avillafiorita/jekyll-datapage_gen

module Jekyll

  # this class is used to tell Jekyll to generate a page
  class DataPage < Page
    # - site and base are copied from other plugins: I’m not sure what they do :/
    # - `dir` is the default output directory
    # - `data` is the data defined in `_data.yml` of the record for which we are generating a page
    # - `template` is the name of the template for generating the page
    def initialize(site, base, dir, name, data, template, title, upsell)
      @site = site
      @base = base

      # @dir is the directory where we want to output the page
      # @name is the name of the page to generate
      # folder_name = sanitize_filename(name).to_s # name already sanitized
      @dir = dir + '/' + name + '/'

      self.process('index.html')
      self.read_yaml(File.join(base, '_layouts'), template + '.html')
      self.data['title'] = title

      # add all the information defined in _data for the current record to the
      # current page (so that we can access it with liquid tags)
      self.data.merge!(data)
      self.data.merge!(upsell)
    end
  end

  class DataPagesGenerator < Generator
    include Filters # Jekyll filters – includes slugify

    safe true
    def generate(site)

      # Get records defined in _countries.yml
      countries = site.data['countries']
      upsells = site.data['upsells']
      adapters = site.data['adapters']

      adapter_combos = Hash.new
      missing_adapter_combos = Hash.new

      # Generate a hash of available adapter combinations
      adapters.each do |adapter|
        adapter_ASIN = adapter[0]
        adapter = adapter[1]

        adapter["from"].each do |from|
          unless adapter_combos[from]
            adapter_combos[from] = Hash.new
          end

          adapter["to"].each do |to|
            unless from == to
              unless adapter_combos[from][to]
                adapter_combos[from][to] = Array.new
              end

              adapter_combos[from][to] << adapter_ASIN
            end
          end
        end

      end

      # Loop through the countries the first time
      countries.each do |country_1|
        country_1_code = country_1[0]
        country_1_data = country_1[1]

        # Generate the data hash to pass to the generator
          # Append the country code to the hash
          # Wrap the hash in from or to, like in the country combo layout

        from_title = country_1_data['name']
        to_title = from_title

        from_name = slugify(from_title)
        to_name = from_name

        country_1_data["code"] = country_1_code
        from_data = { "from" => country_1_data }
        to_data = { "to" => country_1_data }

        # Generate a from/ page
        upsell = { "upsell" => upsells[upsells.keys.sample] }
        site.pages << DataPage.new(site, site.source, 'from', from_name, from_data, 'from-country', from_title, upsell)

        # Generate a to/ page
        upsell = { "upsell" => upsells[upsells.keys.sample] }
        site.pages << DataPage.new(site, site.source, 'to', to_name, to_data, 'to-country', to_title, upsell)

        # Generate all the country combos
        # Loop through the countries again
        countries.each do |country_2|
          country_2_code = country_2[0]
          country_2_data = country_2[1]

          # Check that the countries don't match
          unless country_1_code == country_2_code

            combo_title = from_title + " to " + country_2_data['name']
            combo_name = slugify(country_2_data['name'])

            country_2_data["code"] = country_2_code
            to_data = { "to" => country_2_data }

            combo_data = from_data.merge(to_data)

            # Generate a from/country_1/to/country_2 combo
            dir = 'from/' + from_name + '/to'
            upsell = { "upsell" => upsells[upsells.keys.sample] }
            site.pages << DataPage.new(site, site.source, dir, combo_name, combo_data, 'country-combo', combo_title, upsell)
          end
        end
      end
    end
  end

end
