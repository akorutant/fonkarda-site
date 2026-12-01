export const players = [
  {name:'Akoru',role:'Проводник',hours:32,tint:'#975b46',image:'gathering',away:false},
  {name:'Fern',role:'Исследователь',hours:26,tint:'#478069',image:'grove',away:false},
  {name:'Runa',role:'Следопыт',hours:21,tint:'#926885',image:'dunes',away:true},
  {name:'Tide',role:'Ныряльщик',hours:18,tint:'#486f92',image:'reef',away:false},
  {name:'Moss',role:'Хранитель',hours:16,tint:'#737d48',image:'ruins',away:false},
  {name:'Iris',role:'Разведчик',hours:14,tint:'#73689c',image:'storm',away:true},
]
export type Player = typeof players[number]
