class ZlGameMenu {
    constructor(root) {//构造函数，并传入总的对象zl_game
        this.root = root;//保存root信息
        this.$menu = $(`
<div class="zl-game-menu">
    <div class="zl-game-menu-field">
        <div class="zl-game-menu-field-item zl-game-menu-field-item-single-mode">
            单人模式
        </div>
        <br>
        <div class="zl-game-menu-field-item zl-game-menu-field-item-multi-mode">
            多人模式
        </div>
        <br>
        <div class="zl-game-menu-field-item zl-game-menu-field-item-settings">
            退出
        </div>
    </div>
</div>
`);//js对象的变量名前可以加$表示他是html对象
        this.$menu.hide();
        this.root.$zl_game.append(this.$menu);
        this.$single_mode = this.$menu.find('.zl-game-menu-field-item-single-mode');
        this.$multi_mode = this.$menu.find('.zl-game-menu-field-item-multi-mode');
        this.$settings = this.$menu.find('.zl-game-menu-field-item-settings');

        this.start();
    }

    start() {
        this.add_listening_events();
    }

    add_listening_events() {
        let outer = this;
        this.$single_mode.click(function(){
            outer.hide();
            outer.root.playground.show("single mode");
        });
        this.$multi_mode.click(function(){
            outer.hide();
            outer.root.playground.show("multi mode");
        });
        this.$settings.click(function(){
            outer.root.settings.logout_on_remote();
        });
    }

    show() {// 显示menu界面
        this.$menu.show();
    }

    hide() {// 关闭menu界面
        this.$menu.hide();
    }
}
