<?php

namespace app\admin\controller\facrm;

use app\common\controller\Backend;

/**
 * 标签表
 * @internal
 * @icon fa fa-tags
 */
class Tag extends Backend
{

    /**
     * Tag模型对象
     */
    protected $model = null;
    protected $noNeedRight = ['selectpage', 'autocomplete'];

    public function _initialize()
    {
        parent::_initialize();
        $this->model = new \app\admin\model\facrm\Tag;
        $this->request->filter(['strip_tags']);
    }

    public function index()
    {
        return;
    }

    public function selectpage()
    {
        $response = parent::selectpage();
        $word = (array)$this->request->request("q_word/a");
        if (array_filter($word)) {
            $result = $response->getData();
            $list = [];
            foreach ($result['list'] as $index => $item) {
                $list[] = strtolower($item['name']);
            }
            foreach ($word as $k => $v) {
                if (!in_array(strtolower($v), $list)) {
                    array_unshift($result['list'], ['id' => $v, 'name' => $v]);
                }
                $result['total']++;
            }
            $response->data($result);
        }
        return $response;
    }

    public function autocomplete()
    {
        $q = $this->request->request('q');
        $list = \app\admin\model\facrm\Tag::where('name', 'like', '%' . $q . '%')->column('name');
        echo json_encode($list);
        return;
    }

    /**
     * 修改
     * @Internal
     * @return mixed
     */
    public function edit($ids = null)
    {
        $this->error();
    }

    /**
     * @Internal
     * @return mixed
     */
    public function del($ids = "")
    {
        $this->error();
    }

    /**
     * @Internal
     * @return mixed
     */
    public function multi($ids = "")
    {
        $this->error();
    }

    /**
     * @Internal
     * @return mixed
     */
    public function add()
    {
        $this->error();
    }

}
