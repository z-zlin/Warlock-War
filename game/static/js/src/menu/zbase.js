class ZlGameMenu {
    constructor(root) {//构造函数，并传入总的对象zl_game
        this.root = root;//保存root信息
        this.$menu = $(`
<div class="zl-game-menu">
</div>
`);//js对象的变量名前可以加$表示他是html对象
        this.root.$zl_game.append(this.$menu);
    }
}
