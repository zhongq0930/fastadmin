<?php

namespace app\admin\model\facrm\flow;

use think\Model;
use traits\model\SoftDelete;

class Step extends Model
{
    // 表名
    protected $name = 'facrm_flow_step';
    // 自动写入时间戳字段
    protected $autoWriteTimestamp = 'int';
    // 定义时间戳字段名
    protected $createTime = 'create_time';
    protected $updateTime = false;
    protected $deleteTime = false;

}