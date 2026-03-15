// 这个默认路由是左边tab页显示用的

const DefaultRouter = [
  {
    title: '整体画像',
    icon: 'overview',
    component: '/manage/all',
    path: 'all',
    menuPath: '/manage/all',
    hidden: '0',
    children: [
      {
        title: '动态全流程',
        icon: 'overview',
        component: '/manage/all/active',
        path: 'active',
        menuPath: '/manage/all/active',
        hidden: '0',
        children: [],
      },
      {
        title: '章节画像',
        icon: 'overview',
        component: '/manage/all/chapter',
        path: 'chapter',
        menuPath: '/manage/all/chapter',
        hidden: '0',
        children: [],
      },
    ],
  },
  {
    title: '个人画像',
    icon: 'overview',
    component: '/manage/person',
    path: 'person',
    menuPath: '/manage/person',
    hidden: '0',
    children: [
      {
        title: '动态全流程',
        icon: 'overview',
        component: '/manage/person/active2',
        path: 'person/',
        menuPath: '/manage/person/active2',
        hidden: '0',
        children: [],
      },
      {
        title: '章节画像',
        icon: 'overview',
        component: '/manage/person/chapter2',
        path: 'chapter3',
        menuPath: '/manage/person/chapter2',
        hidden: '0',
        children: [],
      },
    ],
  },
];

export default DefaultRouter;
