import util   from 'util';
import Device from './device.js';

/**
 * Gateway constructor.
 * @param {Object} options - options to pass to device such as id key and secret
 * @return {undefined} undefined
 */
const Peripheral = function(options) {
  Device.call(this, options);

  this.gateway = options.gateway;
};

util.inherits(Peripheral, Device);

export default Peripheral;
