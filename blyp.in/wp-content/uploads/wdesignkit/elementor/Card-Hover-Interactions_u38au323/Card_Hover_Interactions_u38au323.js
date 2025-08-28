(function($) {
    "use strict";
    var WidgetScrollSequenceHandler = function($scope, $) {
        let is_editable = elementorFrontend ? .isEditMode();
        let mainCard = $scope.find('.wkit-card-hvr-main-interact');
        let getContent = mainCard[0].querySelector('.wkit-card-hvr-inn-content');
        let getTitle = mainCard[0].querySelector('.wkit-card-hvr-title');
        let titleHeight = getTitle.offsetHeight;

        getContent.style.transform = 'translateY(calc(100% - ' + titleHeight + 'px))';

        mainCard[0].addEventListener('mouseenter', function() {
            getContent.style.transform = 'translateY(0)';
        });

        mainCard[0].addEventListener('mouseleave', function() {
            getContent.style.transform = 'translateY(calc(100% - ' + titleHeight + 'px))';
        });
    };
    $(window).on('elementor/frontend/init', function() {
        elementorFrontend.hooks.addAction('frontend/element_ready/wb-u38au323.default', WidgetScrollSequenceHandler);
    });
})(jQuery);