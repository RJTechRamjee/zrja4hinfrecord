sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zrja4hinfrecord/test/integration/pages/InfoRecordList",
	"zrja4hinfrecord/test/integration/pages/InfoRecordObjectPage"
], function (JourneyRunner, InfoRecordList, InfoRecordObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zrja4hinfrecord') + '/test/flp.html#app-preview',
        pages: {
			onTheInfoRecordList: InfoRecordList,
			onTheInfoRecordObjectPage: InfoRecordObjectPage
        },
        async: true
    });

    return runner;
});

