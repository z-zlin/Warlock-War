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
