from django.http import HttpResponse

def index(request):
    line1 = '<h1 style="text-align: center">原神启动</h1>'
    line4 = '<a href="/play/">进入游戏界面</a>'
    line3 = '<hr>'
    line2 = '<img src="https://webstatic.mihoyo.com/upload/static-resource/2023/02/13/f8b499ac6292ca194ecb71a6654e4407_7333191867175871197.jpg">'
    return HttpResponse(line1 + line4 + line3 + line2)

def play(request):
    line1 = '<h1 style="text-align: center">游戏界面</h1>'
    line3 = '<a href="/">返回主页面</a>'
    line2 = '<img src="https://webstatic.mihoyo.com/upload/static-resource/2023/02/13/f8b499ac6292ca194ecb71a6654e4407_7333191867175871197.jpg">'
    return HttpResponse(line1 + line3 +line2)
