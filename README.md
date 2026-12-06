# walkerfhinkle.github.io

Personal site for Walker F. Hinkle. Built on "Dimension" by HTML5 UP (CCA 3.0).

- `index.html` – the whole site (About, Experience, Fun Projects, Contact)
- `assets/css/custom.css` – additions on top of the template
- `projects/reel-roulette/` – public sample of Reel Roulette

## Project card previews

Every `<a class="project">` card shows a live preview of its link in a box on the right (on top for phones), zoomed in on the center of the page. Options, added to the card's opening tag:

- `data-preview="off"` – no preview
- `data-preview-img="images/name.png"` – show a screenshot instead of the live site
- `data-preview-img="images/logo.png" data-preview="logo"` – show a logo, fit inside the card
- `data-preview-url="https://..."` – preview a different page than the card links to
- `data-preview="phone"` – for phone-shaped pages: renders the page at phone width
- `data-preview-view="900"` – how much of the page's width to show (default 640; bigger = more zoomed out)
- `data-preview-width="430"` – render the live page at a custom width

If a live preview shows up blank, that site blocks being embedded; switch that card to a screenshot or logo.
