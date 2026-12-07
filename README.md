# The Weekly Brief

Pages
- `index.html`: this week's brief, predictions and stock ratings
- `research/index.html`: research any U.S. stock (live price, chart, analysts, earnings, news, insights). Link to a stock with `research/index.html#TICKER`.
- `pro/index.html`: Pro tools (access code in `config.js`)
- `subscribe/index.html`: Free and Pro plans
- `archive/index.html`: every issue
- `data.json`: market data snapshot
- `config.js`: API key, subscription links and Pro access code

Turn on live data
1. Get a free API key at finnhub.io.
2. Paste it into `finnhubKey` in `config.js`.
3. Publish the folder on its own web address (GitHub Pages or Netlify). Live data and charts don't load inside Claude's preview.

Turn on subscriptions
Create a Substack publication, turn on paid plans ($10/month, $96/year), and paste the links into `config.js`.
