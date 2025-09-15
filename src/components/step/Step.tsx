import React, {PureComponent} from 'react';
import HorizontalStep from './Step.horizontal';
import VerticalStep from './Step.vertical';

export default class Step extends PureComponent<any, any> {
    constructor(props) {
        super(props);
    }

    render() {
        const {isVertical} = this.props;
        let DefaultComponent: any = HorizontalStep;
        if (isVertical) DefaultComponent = VerticalStep;
        return <DefaultComponent {...this.props} />;
    }
}

// Step.propTypes = {
//     titles: PropTypes.array,
//     currentStep: PropTypes.number,
//     style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
//     items: PropTypes.array,
//     isVertical: PropTypes.bool,
//     iconActive: PropTypes.any,
//     iconChecked: PropTypes.any,
//     iconUnchecked: PropTypes.any,
//     circleColorActive: PropTypes.string,
//     circleColorChecked: PropTypes.string,
//     circleColorUnchecked: PropTypes.string,
//     circleBorderColorActive: PropTypes.string,
//     circleBorderColorChecked: PropTypes.string,
//     circleBorderColorUnchecked: PropTypes.string,
//     lineColorActive: PropTypes.string,
//     lineColorInActive: PropTypes.string,
//     titleStyle: PropTypes.object,
//     descriptionStyle: PropTypes.object,
//     dateStyle: PropTypes.object,
// };

// Step.defaultProps = {
//     titles: [],
//     currentStep: 0,
//     isVertical: false,
//     iconActive: imgIcCheck,
//     iconChecked: imgIcCheck,
//     iconUnchecked: imgIcCheck,
//     circleColorActive: Colors.primary[600],
//     circleColorChecked: Colors.primary[600],
//     circleColorUnchecked: Colors.gray[400],
//     circleBorderColorActive: Colors.primary[600],
//     circleBorderColorChecked: Colors.primary[600],
//     circleBorderColorUnchecked: Colors.gray[400],
//     lineColorActive: Colors.primary[600],
//     lineColorInActive: Colors.gray[400],
// };
