css=open('page.css').read()
js=open('stories.js').read()+"\n"+open('pics.js').read()+"\n"+open('texts.js').read()+"\n"+open('pick.js').read()+"\n"+open('sb.js').read()+"\n"+open('cs.js').read()+"\n"+open('passages.js').read()+"\n"+open('logic.js').read()+open('views.js').read()+open('events.js').read()
js=js.replace('/*STORIES*/','')
html=f'''<!DOCTYPE html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Clue Detectives</title>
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
