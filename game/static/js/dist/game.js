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
let ZL_GAME_OBJECTS = [];//用数组存所有物体


class ZlGameObject {
    constructor() {
        ZL_GAME_OBJECTS.push(this);

        this.has_called_start = false; //是否执行过start函数
        this.timedelta = 0; //当前帧距离上一帧的时间间隔，避免因浏览器不同导致物体移动速度不同
    }

    start() { // 只会在第一帧执行一次
    }

    update() { // 每一帧均会执行一次
    }

    on_destroy() {//在被销毁前执行一次
    }

    destory() { // 删掉该物体
        this.on_destory();


        for (let i = 0; i < ZL_GAME_OBJECTS.length; i++) {
            if(ZL_GAME_OBJECTS[i] === this) {
                ZL_GAME_OBJECTS.splice(i,1);
                break;
            }
        }
    }
}

let last_timestamp;
let ZL_GAME_ANIMATION = function(timestamp) {//每一帧的操作函数
    for (let i = 0;i<ZL_GAME_OBJECTS.length; i++){
        let obj = ZL_GAME_OBJECTS[i];
        if(!obj.has_called_start) {
            obj.start();
            obj.has_called_start = true;
        } else {
            obj.timedelta = timestamp - last_timestamp;
            obj.update();
        }
    }

    last_timestamp = timestamp;

    requestAnimationFrame(ZL_GAME_ANIMATION);
}

requestAnimationFrame(ZL_GAME_ANIMATION);//将一秒钟分为60帧的函数
class GameMap extends ZlGameObject {
    constructor(playground) {
        super();
        this.playground = playground;
        this.$canvas =$(`<canvas></canvas>`);//画布
        this.ctx = this.$canvas[0].getContext('2d');
        this.ctx.canvas.width = this.playground.width;
        this.ctx.canvas.height = this.playground.height;
        this.playground.$playground.append(this.$canvas);
    }

    start() {
    }

    update() {
        this.render();
    }

    render() {
        this.ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
        this.ctx.fillRect(0,0,this.ctx.canvas.width,this.ctx.canvas.height);
    }
}
class Player extends ZlGameObject {
    constructor(playground, x, y, radius, color, speed, is_me) {//总游戏界面类，球的中心点坐标和半径，颜色，移动速度，是否为自己
        super();//调用基类构造函数，将其加入到数组中，每秒刷新60次
        this.playground = playground;
        this.ctx = this.playground.game_map.ctx;
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.speed = speed;
        this.is_me = is_me;
        this.eps = 0.1;
    }

    start() {
    }

    update() {
        this.render();
    }

    render() {
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        this.ctx.fillStyle = this.color;
        this.ctx.fill();
    }
}
class ZlGamePlayground {
    constructor(root) {
        this.root = root;
        this.$playground = $(`<div class="zl-game-playground"></div>`);

        // this.hide();//因为首先打开是菜单界面，所以playground界面先要关闭
        this.root.$zl_game.append(this.$playground);
        this.width = this.$playground.width();
        this.height = this.$playground.height();
        this.game_map = new GameMap(this);
        this.players = [];
        this.players.push(new Player(this, this.width / 2, this.height / 2, this.height * 0.05, "white", this.height * 0.15, true));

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
export class ZlGame {
    constructor(id) {
        this.id = id;//web.html里的类的id
        this.$zl_game = $('#' + id);//找出id对应的div并保存赋值
        //this.menu = new ZlGameMenu(this);
        this.playground = new ZlGamePlayground(this);

        this.start();
    }

    start() {
    }
}
