import { Navigate } from 'react-router-dom';

import Layout from '@/components/Layout';
import FindPassword from '@/pages/FindPassword';
import BackendLogin from '@/pages/Login';
import NotFound from '@/pages/NotFound';

import AuthGuard from '../components/AuthGuard';
import ClassManage from '../pages/ClassManage';
import Exercise from '../pages/Exercise';
import OverView from '../pages/OverView';
import Quiz from '../pages/Quiz';
import AllActive from '../pages/Teacher/AllActive';
import AllChapter from '../pages/Teacher/AllChapter';
import PersonActive from '../pages/Teacher/PersonActive';
import PersonChapter from '../pages/Teacher/PersonChapter';

const constantRoutes = [
  {
    path: '/',
    title: '登录界面',
    hidden: true,
    element: <BackendLogin />,
    children: [
      {
        index: true,
        element: (
          <Navigate
            to="/scholar-guard"
            replace
          />
        ),
      },
      {
        path: 'scholar-guard',
        title: '登录界面',
        element: <BackendLogin />,
        hidden: false,
      },
    ],
  },
  {
    path: 'findPassword',
    title: '找回密码',
    element: <FindPassword />,
  },
  {
    path: 'manage',
    title: '管理端',
    element: (
      <AuthGuard>
        <Layout />
      </AuthGuard>
    ),
    hidden: true,
    children: [
      // { index: true, element: <Navigate to={"/manage/home"} replace /> },
      { path: 'overview', title: '总览', element: <OverView />, hidden: false },
      { path: 'class', title: '班级管理', element: <ClassManage />, hidden: false },
      { path: 'exercise', title: '习题分析', element: <Exercise />, hidden: false },
      { path: 'quiz', title: '测验管理', element: <Quiz />, hidden: false },
      {
        path: 'all',
        title: '整体画像',
        children: [
          { path: 'active', title: '动态全流程', element: <AllActive />, hidden: false },
          { path: 'chapter', title: '章节画像', element: <AllChapter />, hidden: false },
        ],
        hidden: false,
      },
      {
        path: 'person',
        title: '个人画像',
        children: [
          { path: 'active2', title: '动态全流程', element: <PersonActive />, hidden: false },
          { path: 'chapter2', title: '章节画像', element: <PersonChapter />, hidden: false },
        ],
        hidden: false,
      },
    ],
  },
  { path: '*', title: '404页面', element: <NotFound /> },
];
export default constantRoutes;
