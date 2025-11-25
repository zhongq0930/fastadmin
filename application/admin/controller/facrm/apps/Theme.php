<?php

namespace app\admin\controller\facrm\apps;

use app\common\controller\Backend;
use think\Session;

/**
 * 移动端主题
 * @icon fa fa-gears
 */
class Theme extends Backend
{

    public function _initialize()
    {
        parent::_initialize();
        $this->request->filter('xss_clean');
    }
    /**
     * 查看
     */
    public function index()
    {
        if ($this->request->isPost()) {
            $preview = $this->request->post('preview');
            $navbar = $this->request->post('navbar/a', []);
            $theme = $this->request->post('theme/a', []);
            $tabbar = $this->request->post('tabbar/a', []);

            $tabbar['borderTop'] = $tabbar['borderTop'];
            if (isset($tabbar['list'])) {
                foreach ($tabbar['list'] as $index => &$item) {
                    $item = array_merge($item, [
                        'count'        => 0,
                        'isDot'        => false,
                        'badgeColor'   => $theme['color'], //字体颜色
                        'badgeBgColor' => $theme['bgColor'], //背景颜色
                    ]);
                }
                $tabbar['list'] = array_values($tabbar['list']);
            }
            $navbar['isshow'] = true;
            $tabbar['isshow'] = true;
            $config = [
                'navbar' => $navbar,
                'theme'  => $theme,
                'tabbar' => $tabbar,
            ];

            //如果是预览模式则写入session
            if ($preview==1) {
                Session::set("facrmpreviewtheme", $config);
            }else if ($preview==2){
                //恢复默认是配置
                Session::delete("facrmpreviewtheme");
                \addons\facrm\library\Theme::del();
            } else {
                Session::delete("facrmpreviewtheme");
                \addons\facrm\library\Theme::set($config);
            }
            $this->success();
        }
        $config = \addons\facrm\library\Theme::get();

        $this->view->assign("themeConfig", $config);
        $this->assignconfig("themeConfig", $config);
        return $this->view->fetch();
    }

}
