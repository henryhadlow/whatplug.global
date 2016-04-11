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

      # print @dir
      # print "\n"
      # print data
      # print "\n"
      # print "\n"

      # add all the information defined in _data for the current record to the
      # current page (so that we can access it with liquid tags)
      self.data.merge!(data)
      self.data.merge!(upsell)
    end
  end

  module GenerateAdapterCombinations
    # Generate a hash of available adapter combinations
    def generate_adapter_combinations(adapters)
      adapter_combos = Hash.new
      adapters.each do |adapter|
        adapter_ASIN = adapter[0]
        adapter = adapter[1]

        adapter["from"].each do |from|
          adapter["to"].each do |to|
            unless from == to
              unless adapter_combos[from]
                adapter_combos[from] = Hash.new
              end
              unless adapter_combos[from][to]
                adapter_combos[from][to] = Array.new
              end

              adapter_combos[from][to] << adapter_ASIN
            end
          end
        end
      end
      return adapter_combos
    end
  end

  module DeterminePlugMismatches
    # Generate a hash of available adapter combinations
    def determine_plug_mismatches(from_plugs, to_plugs, plug_data)
      output = Hash.new
      output["matches"] = Hash.new
      output["mismatches"] = Hash.new
      from_plugs.each do |from|
        to_plugs.each do |to|
          if from == to
            unless output["matches"][from]
              output["matches"][from] = Array.new
            end
            output["matches"][from] << to

          # If the plugs don't match but are compatible, add to the list of matches
          elsif plug_data[from]["compatible-with-sockets"] && plug_data[from]["compatible-with-sockets"].include?(to)
            unless output["matches"][from]
              output["matches"][from] = Array.new
            end
            output["matches"][from] << to

          else
            unless output["mismatches"][from]
              output["mismatches"][from] = Array.new
            end
            output["mismatches"][from] << to
          end
        end
      end

      # Determine if this is an exact, partial or no-match situation
      if output["mismatches"].size == 0
        output["plug-match-situation"] = "exact-match"
      elsif output["matches"].size == 0
        output["plug-match-situation"] = "no-match"
      else
        output["plug-match-situation"] = "partial-match"
      end
      return output
    end
  end

  class CountryPagesGenerator < Generator
    include Filters # Jekyll filters – includes slugify
    include GenerateAdapterCombinations
    include DeterminePlugMismatches

    safe true
    def generate(site)

      # Get records defined in _countries.yml
      countries = site.data['countries']
      upsells = site.data['upsells']
      adapters = site.data['adapters']
      plug_data = site.data['plugs']

      missing_adapters = Hash.new # This gets populated later

      # Generate a hash of available adapter combinations
      adapter_combos = generate_adapter_combinations(adapters)

      # Loop through the countries the first time
      countries.each do |country_1|
        country_1_code = country_1[0]
        country_1_data = country_1[1]

        # Generate the data hash to pass to the generator

        from_title = country_1_data['name']
        to_title = from_title
        from_name = slugify(from_title)
        to_name = from_name

        # Append the country code to the hash
        country_1_data["code"] = country_1_code

        # Wrap the hash in from or to, like in the country combo layout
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

            # Generate a hash of the plug matches and mismatches for this country combo
            from_plugs = combo_data["from"]["plugs"]
            to_plugs = combo_data["to"]["plugs"]
            matches_mismatches = determine_plug_mismatches(from_plugs, to_plugs, plug_data)
            combo_data.merge!(matches_mismatches)

            # For each mismatch, pick the correct adapter
            adapters_selected = Hash.new
            missing_adapters_selected = Hash.new
            unless combo_data["plug-match-situation"] == "exact-match"

              # Cycle through the mismatches
              combo_data["mismatches"].each do |mismatch|
                from = mismatch[0]
                mismatch[1].each do |to|

                  # Check if there's an adapter for this combo
                  if adapter_combos[from] && adapter_combos[from][to]
                    # Add it to the list of selected adapters
                    adapter_selected = adapter_combos[from][to].first

                    # TODO: add logic to select the best adapter, not just the first one

                    # If that adapter ASIN isn't already present, add it
                    unless adapters_selected[adapter_selected]
                      adapters_selected[adapter_selected] = Hash.new
                      adapters_selected[adapter_selected]["from"] = Array.new
                      adapters_selected[adapter_selected]["to"] = Array.new
                      # Add the specific from and to information for this case
                      adapters_selected[adapter_selected]["from"] << from
                      adapters_selected[adapter_selected]["to"] << to

                    # If the adapter ASIN is already present, just append the from and to information
                    else
                      unless adapters_selected[adapter_selected]["from"].include?(from)
                        adapters_selected[adapter_selected]["from"] << from
                      end
                      unless adapters_selected[adapter_selected]["to"].include?(to)
                        adapters_selected[adapter_selected]["to"] << to
                      end

                    end

                  # Otherwise, add to missing_adapters (site wide)
                  # and to missing_adapters_selected (page-specific)
                  else
                    unless missing_adapters[from]
                      missing_adapters[from] = Array.new
                    end
                    # missing_adapters is site-wide so may already contain this adapter
                    unless missing_adapters[from].include?(to)
                      missing_adapters[from] << to
                    end
                    unless missing_adapters_selected[from]
                      missing_adapters_selected[from] = Array.new
                    end
                    missing_adapters_selected[from] << to

                  end
                end
              end
            end

            # Add adapters into the data to be included
            combo_data["adapters"] = adapters_selected
            combo_data["missing-adapters"] = missing_adapters_selected

            # Generate a from/country_1/to/country_2 combo page
            dir = 'from/' + from_name + '/to'
            upsell = { "upsell" => upsells[upsells.keys.sample] }
            site.pages << DataPage.new(site, site.source, dir, combo_name, combo_data, 'country-combo', combo_title, upsell)
          end
        end
      end
      print "Missing adapters: \n"
      print missing_adapters
    end
  end

end
