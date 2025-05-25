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
class ZlGame {
    constructor(id) {
        this.id = id;//web.html里的类的id
        this.$zl_game = $('#' + id);//找出id对应的div并保存赋值
        this.menu = new ZlGameMenu(this);
    }
}
