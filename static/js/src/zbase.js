export class ZlGame {
    constructor(id,AcWingOS, access, refresh) {
        this.id = id;//web.html里的类的id
        this.$zl_game = $('#' + id);//找出id对应的div并保存赋值
        this.AcWingOS = AcWingOS;
        this.access = access;
        this.refresh = refresh;


        this.settings = new Settings(this);
        this.menu = new ZlGameMenu(this);
        this.playground = new ZlGamePlayground(this);

        this.start();
    }

    start() {
    }
}
