
import { Pet } from './types';

export const SAMPLE_PETS: Pet[] = [
  {
    id: '1',
    name: 'Bailey',
    category: 'dog',
    breed: '金毛寻回犬',
    age: '3个月大',
    location: '旧金山, CA',
    distance: '2.5英里',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTgD2TXwxHGqXn4ODx9CaRA55GbANzk-bqBIzXpApUiVvk4uOxJqgagarsOeVZ6objxRCIFWnMqm5XWOzfz3mTWipoA2a1FyYclPJg_0L1f37RLaBtoCXk9azd9RgQ1tE4vCWWCVtm2piLy3jRnke79d0s-UsUKt0FueRkw6GMfg_IjHd70Uknl2MPONsg6km3cdMww7sgue__hTRxNMt5B9l5cCPDYGcl-m4iBfF8Gv2ugbogpl6LqnkVCRHx4SxGAjQhnVtc85OQ',
    gender: 'female',
    description: 'Bailey是一只充满欢乐的小狗，正在寻找她的永远的家！她是从当地一家收容所救出的，从第一天起就展现出了满满的爱。以她的年纪来说，她非常聪明，已经开始进行基础的笼内训练了。她喜欢在公园里玩接球游戏，与其他狗狗和小孩相处得非常好。',
    vaccines: true,
    neutered: true,
    personality: '性格友好',
    rescuer: {
      name: '湾区动物救援站',
      type: '救助站 • 认证成员',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2r4tosxllyu5F9fHemrSpCZKehCcXUY_otSlRgG4Plx4l-eRUnmHP_b_K7Xil20hfX81p9u6IeEOfJyO6jJEQ7N_SRytbXKP36fq6ojRxv8W87_dg1PD9jqXG4aXY6QnFy5lmCxtG0PppE45NUyt4AzdoaMgGxaHjGU7GiBw5p-j0vRXqxrEMke8iVZWVeGen-XttqQNQcp9bvD2XJIqQWp4V0oQobVIVGLp4TvTIU13bOxjrCO7dRXDmds0UYW5LITI32ofxmrMA'
    }
  },
  {
    id: '2',
    name: 'Coco',
    category: 'dog',
    breed: '法斗',
    age: '2岁',
    location: '洛杉矶, CA',
    distance: '1.5 km',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8guQxwZyz-saiSBlUX7wQfgsxosT5_QBjZYytYd63WzTD6v6gtCFOpWitIOphzxDXyIdGu-XxTp8ZlrH0HpWGp0UOiyKfIVrpbseWybqPTpVSmmdJffPNH8qN98MXwS6ZHRochYKZcvDbarQHN2pU26I0A4sXB_SjlILx_HD5n5DWIgJk_UCgxfIuiNQGWtqtByjpwniJGXTFjcpm-oX0uwqJCRxUeuu_Tlf5SbEJ09IgZ5RsZx25oIzZuxxswYEKKYA_J7rnWfr8',
    gender: 'male',
    description: 'Coco是一个温文尔雅的小伙子，他喜欢在阳光下打盹。',
    vaccines: true,
    neutered: true,
    personality: '文静温和',
    rescuer: {
      name: '爱心收容所',
      type: '救援组织',
      avatar: 'https://picsum.photos/id/101/200/200'
    }
  },
  {
    id: '3',
    name: 'Snowball',
    category: 'rabbit',
    breed: '安哥拉兔',
    age: '1岁',
    location: '圣何塞, CA',
    distance: '0.8 km',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqGeii5Q1IrRbZAkvkImj7Q69fb7hjMAL8oGQ53JTCp400RHv_4yyR2qxycTuPjV20ARLOeND3yD-hsbxbJfaMpO-pc-sVbadNXs0fpv-wH9SRntlepVUT-E_LQCk5_2IwpPxqhHPnLb2tPPWS7RqwiUPj3IHSV9VgiXtKU1fl7RZDf1iE9URv2MtWPNUnp-OwovDH47GED-xEK8mFYfYiaCGTEELtADwbys44q0dC4XUd8A3FYSMxd53W2q1pSPpgoKGS36zAqz6I',
    gender: 'female',
    description: '正如她的名字，Snowball像个雪球一样毛茸茸。',
    vaccines: false,
    neutered: true,
    personality: '活泼好动',
    rescuer: {
      name: '小宠乐园',
      type: '独立救助人',
      avatar: 'https://picsum.photos/id/102/200/200'
    }
  },
  {
    id: '4',
    name: 'Mittens',
    category: 'cat',
    breed: '暹罗猫',
    age: '6个月',
    location: '旧金山, CA',
    distance: '3.2 km',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLSWbxBx0x_0yDPkTwEVnQdRbrq4UZX4d0tJr-kYJuyqzHjbdqwfRtFke2760SQjMvglOjrmXImXM7fxDBhS2blOQF9koLl8gnCgdWmhxR9yBqNJC0EFgePsHMpoTuK2sQppxXiYiNgo_D1aoTS7coarkW1OKySYAJdHrCCoS9ho7h3jMr4y-MhLayIy_WPn2wvFH8q7q9ydJLEAy8X_k3mLFblDlMPnVs6Pw2jBNzIr3R69_4v3sqCHKrSfhQt7baYgzyul1SwWEG',
    gender: 'female',
    description: 'Mittens是一个好奇心极重的小家伙。',
    vaccines: true,
    neutered: false,
    personality: '好奇心强',
    rescuer: {
      name: '城市流浪猫',
      type: '公益组织',
      avatar: 'https://picsum.photos/id/103/200/200'
    }
  }
];
