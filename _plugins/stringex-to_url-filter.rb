# Add stringex gem .to_url function as a jekyll filter
# Stringex gives better results than the built-in jekyll slugify filter

module Jekyll

  module StringexToURL
    require 'stringex'

    # use it like this: {{ input | to_url }}
    # to convert a string into a slug

    def to_url(input)
      return input unless input.is_a?(String)
      input.to_url
    end
  end

end

Liquid::Template.register_filter(Jekyll::StringexToURL)
