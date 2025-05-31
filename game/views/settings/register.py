from django.http import JsonResponse
from django.contrib.auth import login
from django.contrib.auth.models import User
from game.models.player.player import Player


def register(request):
    data = request.GET
    username = data.get("username","").strip()
    password = data.get("password","").strip()
    password_confirm = data.get("password_confirm","").strip()
    if not username or not password:
        return JsonResponse({
            'result' : "用户名和密码不能为空",
        })
    if password != password_confirm:
        return JsonResponse({
            'result': "两个密码不一致",
        })
    if User.objects.filter(username=username).exists():
        return JsonResponse({
            'result': "用户名已存在"
        })
    user = User(username=username)
    user.set_password(password)
    user.save()
    Player.objects.create(user=user, photo="https://upload-bbs.miyoushe.com/upload/2023/07/23/173455555/f48e8770f2d7300f2a94e44de5dd396a_5141115838232709784.png?x-oss-process=image/resize,s_600/quality,q_80/auto-orient,0/interlace,1/format,png")
    login(request,user)
    return JsonResponse({
        'result': "success",
    })
