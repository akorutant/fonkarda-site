const news = [
['Игровой сервер','Миграция через долину','Стая собирается у озера, чтобы вместе пройти к северному хребту.','Встречаемся в голосовом канале экспедиции. Новички могут присоединиться к проводнику.'],
['Discord','Вечер знакомств','Знакомимся с новыми участниками и подбираем компанию для игры.','Расскажите, за какой вид играете и какой стиль выживания предпочитаете.'],
['Сообщество','Кадры острова','Собираем любимые снимки игроков из последней экспедиции.','Выберите один снимок и добавьте короткую историю о встрече в долине.']];
Vue.createApp({
  data() {
    return {
      news, repeated: [...news,...news,...news],
      images: ['gathering.jpg','sunset.jpg','flight.jpg'],
      dates: ['23 ноября','21 ноября','18 ноября'],
      names: ['Akoru','Fern','Runa','Tide','Moss','Iris'], hours: [32,26,21,18,16,14],
      roles:['Проводник','Исследователь','Следопыт','Ныряльщик','Хранитель','Разведчик'],
      tints:['#975b46','#478069','#926885','#486f92','#737d48','#73689c'],
      profile:null, hoverRank:false, rankPaused:matchMedia('(prefers-reduced-motion: reduce)').matches,
      active: 0, target: news.length, timer: null, title: '', lines: [],
      paused: matchMedia('(prefers-reduced-motion: reduce)').matches
    };
  },
  mounted() {
    this.align();
    this.schedule();
    document.addEventListener('visibilitychange',this.schedule);
    window.addEventListener('resize',this.align);
  },
  methods: {
    align() {
      this.target = news.length + this.active;
      this.scrollToTarget('instant');
    },
    scrollToTarget(behavior) {
      const rail = this.$refs.rail;
      rail.scrollTo({left:rail.children[this.target].offsetLeft, behavior});
    },
    settle() {
      const rail = this.$refs.rail;
      const nearest = Array.from(rail.children).reduce((best,card,index)=>
        Math.abs(card.offsetLeft-rail.scrollLeft)<Math.abs(rail.children[best].offsetLeft-rail.scrollLeft)?index:best,0);
      this.active = nearest % news.length;
      this.target = nearest;
      if (nearest !== news.length + this.active) this.align();
      this.schedule();
    },
    move(step) {
      if(this.target+step<0 || this.target+step>=this.repeated.length) this.align();
      this.target += step;
      this.active = this.target % news.length;
      this.scrollToTarget(matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth');
      this.schedule();
    },
    schedule() {
      clearTimeout(this.timer);
      if(!this.paused && !this.$refs.dialog.open && !document.hidden)
        this.timer=setTimeout(()=>this.move(1),6500);
    },
    openPanel(title,lines) {
      this.title=title;
      this.lines=lines;
      this.$refs.dialog.showModal();
      this.schedule();
    },
    openPlayer(index) {
      this.profile=index;
      this.openPanel(this.names[index],['Место в рейтинге за неделю — '+(index+1),'Время в голосовых каналах — '+this.hours[index]+' ч']);
    },
    info(index) {
      const panels=[
        ['Игровой сервер','Откройте список серверов в Beasts of Bermuda и найдите Fonkarda по названию. Подробности подключения уточняйте в Discord сообщества.'],
        ['Discord Fonkarda','Голосовые встречи, новости и поиск компании для игры. Приглашение появится при подключении сервера.']
      ];
      this.openPanel(panels[index][0],[panels[index][1]]);
    }
  }
}).mount('#app');
