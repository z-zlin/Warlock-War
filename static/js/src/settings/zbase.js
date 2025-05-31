class Settings {
    constructor(root) {
        this.root = root;
        this.platform = "WEB";
        if (this.root.AcWingOS) this.platform = "ACAPP";
        this.username = "";
        this.photo = "";

        this.$settings = $(`
<div class = "zl-game-settings">
        <div class="zl-game-settings-login">
            <div class="zl-game-settings-title">
                登录
            </div>
            <div class="zl-game-settings-username">
                <div class="zl-game-settings-item">
                    <input type="text" placeholder="用户名">
                </div>
            </div>
            <div class="zl-game-settings-password">
                <div class="zl-game-settings-item">
                    <input type="password" placeholder="密码">
                </div>
            </div>
            <div class="zl-game-settings-submit">
                <div class="zl-game-settings-item">
                    <button>登录</button>
                </div>
            </div>
            <div class="zl-game-settings-error-messages">
                用户名密码错误
            </div>
            <div class="zl-game-settings-option">
                注册
            </div>
        </div>
        <div class = "zl-game-settings-register">
        </div>
</div>
`);

        this.$login = this.$settings.find(".zl-game-settings-login");
        this.$login.hide();

        this.$register = this.$settings.find(".zl-game-settings-register");
        this.$register.hide();

        this.root.$zl_game.append(this.$settings);

        this.start();
    }

    start() {
        this.getinfo();
    }

    register() {//打开注册界面
        this.$login.hide();
        this.$register.show();
    }

    login() { //打开登陆界面
        this.$register.hide();
        this.$login.show();
    }

    getinfo() {
        let outer = this;

        $.ajax({
            url: "https://app7511.acapp.acwing.com.cn/settings/getinfo/",
            type: "GET",
            data: {
                platform: outer.platform,
            },
            success: function(resp) {//回调函数
                console.log(resp);
                if (resp.result === "success") {
                    outer.username = resp.username;
                    outer.photo = resp.photo;
                    outer.hide();
                    outer.root.menu.show()
                } else {
                    outer.login();
                }
            }
        });
    }

    hide() {
        this.$settings.hide();
    }

    show() {
        this.$settings.show();
    }
}
