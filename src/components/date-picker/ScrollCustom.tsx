import React, {PureComponent} from 'react';
import {ScrollView} from 'react-native';

class ScrollCustom extends PureComponent<any, any> {
    scrollEnabled: any;
    ScrollView: any;

    constructor(props) {
        super(props);
        this.scrollEnabled = props.scrollEnabled;
        this.state = {scrollEnabled: this.scrollEnabled};
    }

    static defaultProps: {
        removeClippedSubviews: false;
        showsHorizontalScrollIndicator: false;
        showsVerticalScrollIndicator: false;
        scrollEventThrottle: 16;
        scrollEnabled: true;
    };

    scrollTo(event) {
        if (event && this.ScrollView && this.ScrollView.scrollTo) {
            this.ScrollView.scrollTo(event);
        }
    }

    setScrollEnabled(enable) {
        const {scrollEnabled} = this.state;
        if (enable !== scrollEnabled) {
            this.setState({
                scrollEnabled: enable,
            });
        }
    }

    render() {
        const {children} = this.props;
        const {scrollEnabled} = this.state;
        return (
            <ScrollView
                ref={(refName) => {
                    this.ScrollView = refName;
                }}
                {...this.props}
                scrollEnabled={scrollEnabled}
            >
                {children}
            </ScrollView>
        );
    }
}

ScrollCustom.defaultProps = {
    removeClippedSubviews: false,
    showsHorizontalScrollIndicator: false,
    showsVerticalScrollIndicator: false,
    scrollEventThrottle: 16,
    scrollEnabled: true,
};

export default ScrollCustom;
