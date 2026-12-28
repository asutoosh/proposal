# Proposal pages

One page per job application. Every ad is stored here once, and each page picks the ones that fit the job.

- `v/` and `img/`: the ads and their pictures
- `library/ads.json`: title, style, length and one true line about each ad
- `library/me.json`: about me, skills, reviews, how an ad gets made
- `pages/*.json`: one short text file per application
- `build.py`: turns those files into a web page and a PDF

New application:

```
python build.py new my-new-page      # copies the last one to pages/my-new-page.json
# edit that file: the role, the 5 main ads, 5 to 7 more, the answers
python build.py my-new-page
git add -A && git commit -m "New page" && git push
```

The page is then at `https://asutoosh.github.io/proposal/my-new-page/`.
