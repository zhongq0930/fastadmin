var index=1;
define(['jquery', 'bootstrap', 'backend', 'table', 'form'], function ($, undefined, Backend, Table, Form) {

    var Controller = {
        index: function () {
            // 初始化表格参数配置
            Table.api.init({
                extend: {
                    index_url: 'facrm/workweixin/contacts/index',
                    add_url: '',
                    edit_url: '',
                    del_url: '',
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

                        {field: 'customer.owner_user', title: __('归属'),
                            formatter: function (value, row, index) {
                                if (!value) return '-';
                                return '<a href="javascript:;" class="btn-addtab">'+value.nickname+"("+value.id+")"+'</a>';
                            },
                            events: {
                                'click .btn-addtab': function (e, value, row, index) {
                                    Backend.api.open('auth/admin/edit/ids/'+value.id,value.nickname+"-编辑");
                                },
                            },operate: false},

                        {field: 'customer_id', title: __('客户'),
                            formatter: function (value, row, index) {
                                if (!value||!row.customer) return '-';
                                return '<a href="javascript:;" class="btn-addtab">'+row.customer.name+"("+value+")"+'</a>';
                            },
                            events: {
                                'click .btn-addtab': function (e, value, row, index) {
                                    Backend.api.open('facrm/customer/index/edit/ids/'+row.customer_id,__("客户详情"));
                                },
                            }},
                        {field: 'name', title: __('姓名'), operate: "LIKE"},
                        {field: 'avatar', title: __('头像'), events: Table.api.events.image, formatter: Table.api.formatter.image, operate: false},
                        {field: 'corp_full_name', title: __('公司'), operate: "LIKE"},

                        {field: 'external_userid', title: __('userid'), operate: "LIKE"},
                        {
                            field: 'operate',
                            title: __('Operate'),
                            table: table,
                            events: Table.api.events.operate,
                            formatter: Table.api.formatter.operate,
                        }

                    ]
                ]
            });

            // 为表格绑定事件
            Table.api.bindevent(table);
            // 同步微信客户，先同步员工，再同步客户，
            $("#toolbar").on('click', '.btn-cloud', function () {
                var that = this;
                var ids = Table.api.selectedids(table);
                if (ids.length > 10) {
                    return;
                }
                var title = $(that).data('title') || $(that).attr("title") || __('Edit');
                var url = $(that).data('url');
                var data = $(that).data() || {};
                delete data.title;

                Fast.api.ajax({
                    url:url,
                    success:function (res) {
                        Controller.api.syncontacts(1);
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
            syncontacts:function (page) {
                //再同步客户
                Fast.api.ajax({
                    url:'facrm/workweixin/contacts/syn',
                    data:{page:page},
                    success:function (res) {
                        $("#table").bootstrapTable("refresh");
                        Layer.closeAll();
                        if (res.code==1){

                            if (res.data.count>0){
                                Toastr.success(res.msg+",正在同步下一页。。。");
                                var page=parseInt(res.data.page)+1;
                                Controller.api.syncontacts(page);//分页同步
                            }else{
                                Toastr.success(res.msg);
                            }

                        }else {
                            Toastr.error("同步失败:"+res.msg);
                        }
                    }
                });

            }

        }
    };
    return Controller;
});


