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
