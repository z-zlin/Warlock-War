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
            设置
        </div>
    </div>
</div>
`);//js对象的变量名前可以加$表示他是html对象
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
            outer.root.playground.show();
        });
        this.$multi_mode.click(function(){
            console.log("click multi mode");
        });
        this.$settings.click(function(){
            console.log("click settings");
        });
    }

    show() {// 显示menu界面
        this.$menu.show();
    }

    hide() {// 关闭menu界面
        this.$menu.hide();
    }
}
class ZlGamePlayground {
    constructor(root) {
        this.root = root;
        this.$playground = $(`<div>游戏界面</div>`);

        this.hide();//因为首先打开是菜单界面，所以playground界面先要关闭
        this.root.$zl_game.append(this.$playground);
        this.start();
    }

    start() {
    }

    show() { //打开playground界面
        this.$playground.show();
    }

    hide() { //关闭playground界面
        this.$playground.hide();
    }
}
class ZlGame {
    constructor(id) {
        this.id = id;//web.html里的类的id
        this.$zl_game = $('#' + id);//找出id对应的div并保存赋值
        this.menu = new ZlGameMenu(this);
        this.playground = new ZlGamePlayground(this);

        this.start();
    }

    start() {
    }
}
