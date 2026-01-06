sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zrja4hinfrecord',
            componentId: 'InfoRecordObjectPage',
            contextPath: '/InfoRecord'
        },
        CustomPageDefinitions
    );
});