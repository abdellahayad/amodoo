<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Document</title>
</head>
<body>
   
    <form action="/index.php" method="post">
        enter idea
        <input type="text" name="idea">
        <input type="submit">
    </form>
    @foreach($sessions as $session)
        {{  $session->id }}
    @endforeach
</body>
</html>