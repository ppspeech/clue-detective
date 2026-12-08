css=open('page.css').read()
js=open('stories.js').read()+"\n"+open('pics.js').read()+"\n"+open('texts.js').read()+"\n"+open('pick.js').read()+"\n"+open('sb.js').read()+"\n"+open('cs.js').read()+"\n"+open('passages.js').read()+"\n"+open('logic.js').read()+open('views.js').read()+open('events.js').read()
js=js.replace('/*STORIES*/','')
html=f'''<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Clue Detective</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cpath d='M29.5 29.5 41.5 41' stroke='%23121212' stroke-width='8' stroke-linecap='round' fill='none'/%3E%3Ccircle cx='19.4' cy='20.6' r='15' fill='%23f4cb45'/%3E%3Ccircle cx='20' cy='20' r='12' fill='%23abcbf3'/%3E%3Cellipse cx='20' cy='20' rx='7.2' ry='7.8' fill='%23fffefb'/%3E%3Ccircle cx='22.3' cy='21.7' r='3.4' fill='%23121212'/%3E%3C/svg%3E">
<meta name="description" content="Inferencing practice with short stories: read a story aloud, ask the questions, score each answer.">
<style>
{css}
</style>
<style>
{open('fonts.css').read()}</style>
</head>
<body>
<div class="wrap" id="app"><p class="note">Loading your children…</p></div>
<script>
{js}
</script>
</body>
</html>
'''
open('index.html','w').write(html)
