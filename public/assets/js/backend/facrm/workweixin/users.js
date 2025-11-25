var index=1;
define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'facrm/workweixin/users/index',
                    add_url: '',
                    edit_url: 'facrm/workweixin/users/edit',
                    del_url: 'facrm/workweixin/users/del',
                    multi_url: '',
                    table: '',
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
                        {field: 'id', title: 'ID'},

                        {field: 'admin_id', title: __('对应管理员'),
                            formatter: function (value, row, index) {
                                if (!value||!row.admin) return '-'+value;
                                return '<a href="javascript:;" class="btn-addtab">'+row.admin.nickname+"("+value+")"+'</a>';
                            },
                            events: {
                                'click .btn-addtab': function (e, value, row, index) {
                                    Backend.api.open('auth/admin/edit/ids/'+value,row.admin.nickname+"-编辑");
                                },
                            },operate: false},
                        {field: 'userid', title: __('Userid'), operate: "LIKE"},
                        {field: 'name', title: __('姓名'), operate: "LIKE"},
                        {field: 'mobile', title: __('手机'), operate: "LIKE"},
                        {field: 'avatar', title: __('头像'), events: Table.api.events.image, formatter: Table.api.formatter.image, operate: false},
                        {field: 'qr_code', title: __('二维码'), events: Table.api.events.image, formatter: Table.api.formatter.image, operate: false},

                        {
                            field: 'operate',
                            title: __('Operate'),
                            table: table,
                            events: Table.api.events.operate,
                            formatter: Table.api.formatter.operate,
                            buttons: [
                                ]
                        }

                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);

            //先同步员工，
            $("#toolbar").on('click', '.btn-cloud', function () {
                var that = this;

                var url = $(that).data('url');
                Fast.api.ajax({
                    url:url,
                    success:function (res) {
                        Layer.closeAll();
                        if (res.code==1){
                            Toastr.success("同步成功");
                        }else {
                            Toastr.error("同步失败:"+res.msg);
                        }

                        $("#table").bootstrapTable("refresh");
                    }
                })

            });
        },
        add: function () {
            Controller.api.bindevent();

        },
        edit: function () {
            Controller.api.bindevent();

        },
        api: {
            bindevent: function () {
                Form.api.bindevent($("form[role=form]"));
            },

        }
    };
    return Controller;
});


