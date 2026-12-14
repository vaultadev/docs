# Vaulta API documentation

The source for https://docs.vaulta.digital, served by GitHub Pages.

**Don't edit files here by hand.** The API description (`openapi.yaml`) and the site are
maintained in the Vaulta backend repository, where tests check the description against the
API itself, and published here with `scripts/publish_docs.sh`.

`scalar/` holds a pinned, unmodified copy of [Scalar](https://github.com/scalar/scalar)
(MIT licence), which renders the page. It's checked by hash on every publish.

Only documentation belongs in this repository: it is public.
