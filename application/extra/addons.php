<?php

return [
    'autoload' => false,
    'hooks' => [
        'app_init' => [
            'alioss',
        ],
        'module_init' => [
            'alioss',
            'third',
        ],
        'upload_config_init' => [
            'alioss',
        ],
        'upload_delete' => [
            'alioss',
        ],
        'upgrade' => [
            'facrm',
        ],
        'admin_login_init' => [
            'facrm',
        ],
        'admin_login_after' => [
            'facrm',
        ],
        'facrm_flow_verify' => [
            'facrm',
        ],
        'user_register_successed' => [
            'facrm',
        ],
        'facrm_send_email_success' => [
            'facrm',
        ],
        'facrm_send_sms_success' => [
            'facrm',
        ],
        'view_filter' => [
            'facrm',
            'third',
        ],
        'facrm_invoice_opener' => [
            'facrm',
        ],
        'user_delete_successed' => [
            'third',
        ],
        'user_logout_successed' => [
            'third',
        ],
        'action_begin' => [
            'third',
        ],
        'config_init' => [
            'third',
        ],
    ],
    'route' => [
        '/third$' => 'third/index/index',
        '/third/connect/[:platform]' => 'third/index/connect',
        '/third/callback/[:platform]' => 'third/index/callback',
        '/third/bind/[:platform]' => 'third/index/bind',
        '/third/unbind/[:platform]' => 'third/index/unbind',
    ],
    'priority' => [],
    'domain' => '',
];
