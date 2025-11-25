<?php

namespace app\admin\controller\facrm\apps;

use app\admin\model\Admin;
use app\admin\model\AuthGroupAccess;
use app\common\controller\Backend;
use fast\Tree;
use think\addons\Service;
use think\Exception;

/**
 * 系统配置
 *
 * @icon fa fa-gears
 */
class Config extends Backend
{

    /**
     * 基本配置
     */
    public function index()
    {
        $name = 'facrm';
        $info = get_addon_info($name);
        $config = get_addon_fullconfig($name);
        if (!$info) {
            $this->error(__('No Results were found'));
        }
        if ($this->request->isPost()) {
            $params = $this->request->post("row/a", [], 'trim');
            if (!$this->auth->isSuperAdmin()) {
                $this->error(__('超级管理员才能编辑'));
            }
            if ($params) {
                foreach ($config as $k => &$v) {
                    if (isset($params[$v['name']])) {
                        if ($v['type'] == 'array') {
                            $params[$v['name']] = is_array($params[$v['name']]) ? $params[$v['name']] : (array)json_decode($params[$v['name']], true);
                            $value = $params[$v['name']];
                        } else {
                            $value = is_array($params[$v['name']]) ? implode(',', $params[$v['name']]) : $params[$v['name']];
                        }
                        $v['value'] = $value;
                    } else {
                        unset($config[$k]);
                    }
                }
                try {
                    //更新配置文件
                    set_addon_fullconfig($name, $config);
                    \think\addons\Service::refresh();
                    $this->success();
                } catch (Exception $e) {
                    $this->error(__($e->getMessage()));
                }
            }
            $this->error(__('Parameter %s can not be empty', ''));
        }
        $tips = [];
        foreach ($config as $index => &$item) {
            if ($item['name'] == '__tips__') {
                $tips = $item;
                unset($config[$index]);
            }
            if ($item['name'] == 'min_app_secret' && !$this->auth->isSuperAdmin()) {
                $item['value'] = '******';
            }
        }
        $this->view->assign("addon", ['info' => $info, 'config' => $config, 'tips' => $tips]);
        $configFile = ADDON_PATH . $name . DS . 'config.html';
        $viewFile = is_file($configFile) ? $configFile : '';

        return $this->view->fetch($viewFile);
    }

}
