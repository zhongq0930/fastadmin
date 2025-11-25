define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'facrm/product/product/index' + location.search,
                    add_url: 'facrm/product/product/add',
                    edit_url: 'facrm/product/product/edit',
                    del_url: 'facrm/product/product/del',
                    multi_url: 'facrm/product/product/multi',
                    import_url: 'facrm/product/product/import',
                    table: 'facrm_product',
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: $.fn.bootstrapTable.defaults.extend.index_url,
                pk: 'id',
                sortName: 'id',
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id')},
                        {field: 'name', title: __('商品名称')},
                        {field: 'sku', title: __('编码')},
						{field: 'price', title: __('价格')},
                        {field: 'inventory', title: __('库存')},
                        {field: 'specification', title: __('规格')},
                        {field: 'unit', title: __('单位')},
                        {field: 'remark', title: __('备注')},
                        {field: 'create_time', title: __('Createtime'), operate: 'RANGE', addclass: 'datetimerange', formatter: Table.api.formatter.datetime,
							extend: 'autocomplete="off"'},
                        {field: 'update_time', title: __('Updatetime'), operate: 'RANGE', addclass: 'datetimerange', formatter: Table.api.formatter.datetime,
							extend: 'autocomplete="off"'},
                        {field: 'operate', title: __('Operate'), table: table, events: Table.api.events.operate, formatter: Table.api.formatter.operate}
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        recyclebin: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    'dragsort_url': ''
                }
            });

            var table = $("#table");

            // 初始化表格
            table.bootstrapTable({
                url: 'facrm/product/product/recyclebin' + location.search,
                pk: 'id',
                sortName: 'id',
                columns: [
                    [
                        {checkbox: true},
                        {field: 'id', title: __('Id')},
                        {field: 'name', title: __('Name'), align: 'left'},
                        {
                            field: 'delete_time',
                            title: __('删除时间'),
                            operate: 'RANGE',
                            addclass: 'datetimerange',
                            formatter: Table.api.formatter.datetime,
							extend: 'autocomplete="off"'
                        },
                        {
                            field: 'operate',
                            width: '130px',
                            title: __('Operate'),
                            table: table,
                            events: Table.api.events.operate,
                            buttons: [
                                {
                                    name: 'Restore',
                                    text: __('Restore'),
                                    classname: 'btn btn-xs btn-info btn-ajax btn-restoreit',
                                    icon: 'fa fa-rotate-left',
                                    url: 'facrm/product/product/restore',
                                    refresh: true
                                },
                                {
                                    name: 'Destroy',
                                    text: __('Destroy'),
                                    classname: 'btn btn-xs btn-danger btn-ajax btn-destroyit',
                                    icon: 'fa fa-times',
                                    url: 'facrm/product/product/destroy',
                                    refresh: true
                                }
                            ],
                            formatter: Table.api.formatter.operate
                        }
                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
        },
        add: function () {
            // Controller.api.bindevent();
            Form.api.bindevent("form[role=form]", null, null, function (success, error) {
                //下面这一串 是用来处理商品属性的json数据
                var prop = $('#c-prop').val()  //获取属性
                if (prop != "") {
                    prop = eval('(' + prop + ')');  //转换json字符串为json对象
                    for (var i = 0; i < prop.length; i++) {
                        if (prop[i].value == undefined) {
                            prop[i].value = ''
                        }
                    }
                    var data = JSON.stringify(prop)
                    //重新赋值
                    $('#c-prop').val(data)
                }
                Form.api.submit(this, success, error);
                return false;
            });
        },
        edit: function () {
            Controller.api.bindevent();
        },
        api: {
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            }
        }
    };
    return Controller;
});