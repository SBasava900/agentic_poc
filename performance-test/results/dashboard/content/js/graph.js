/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 243.0, "minX": 0.0, "maxY": 69469.0, "series": [{"data": [[0.0, 243.0], [0.1, 251.0], [0.2, 253.0], [0.3, 254.0], [0.4, 256.0], [0.5, 257.0], [0.6, 259.0], [0.7, 260.0], [0.8, 261.0], [0.9, 262.0], [1.0, 263.0], [1.1, 264.0], [1.2, 264.0], [1.3, 265.0], [1.4, 266.0], [1.5, 267.0], [1.6, 267.0], [1.7, 268.0], [1.8, 269.0], [1.9, 270.0], [2.0, 270.0], [2.1, 271.0], [2.2, 272.0], [2.3, 273.0], [2.4, 274.0], [2.5, 275.0], [2.6, 276.0], [2.7, 277.0], [2.8, 278.0], [2.9, 279.0], [3.0, 280.0], [3.1, 280.0], [3.2, 281.0], [3.3, 282.0], [3.4, 283.0], [3.5, 284.0], [3.6, 285.0], [3.7, 285.0], [3.8, 286.0], [3.9, 287.0], [4.0, 287.0], [4.1, 288.0], [4.2, 289.0], [4.3, 290.0], [4.4, 290.0], [4.5, 292.0], [4.6, 292.0], [4.7, 293.0], [4.8, 293.0], [4.9, 294.0], [5.0, 294.0], [5.1, 294.0], [5.2, 295.0], [5.3, 295.0], [5.4, 295.0], [5.5, 295.0], [5.6, 296.0], [5.7, 296.0], [5.8, 296.0], [5.9, 296.0], [6.0, 296.0], [6.1, 297.0], [6.2, 297.0], [6.3, 297.0], [6.4, 297.0], [6.5, 297.0], [6.6, 297.0], [6.7, 297.0], [6.8, 297.0], [6.9, 297.0], [7.0, 298.0], [7.1, 298.0], [7.2, 298.0], [7.3, 298.0], [7.4, 298.0], [7.5, 298.0], [7.6, 298.0], [7.7, 298.0], [7.8, 298.0], [7.9, 299.0], [8.0, 299.0], [8.1, 299.0], [8.2, 299.0], [8.3, 299.0], [8.4, 299.0], [8.5, 299.0], [8.6, 299.0], [8.7, 299.0], [8.8, 299.0], [8.9, 299.0], [9.0, 300.0], [9.1, 300.0], [9.2, 300.0], [9.3, 300.0], [9.4, 300.0], [9.5, 300.0], [9.6, 300.0], [9.7, 300.0], [9.8, 300.0], [9.9, 300.0], [10.0, 300.0], [10.1, 300.0], [10.2, 300.0], [10.3, 301.0], [10.4, 301.0], [10.5, 301.0], [10.6, 301.0], [10.7, 301.0], [10.8, 301.0], [10.9, 301.0], [11.0, 301.0], [11.1, 301.0], [11.2, 301.0], [11.3, 301.0], [11.4, 301.0], [11.5, 301.0], [11.6, 301.0], [11.7, 301.0], [11.8, 301.0], [11.9, 302.0], [12.0, 302.0], [12.1, 302.0], [12.2, 302.0], [12.3, 302.0], [12.4, 302.0], [12.5, 302.0], [12.6, 302.0], [12.7, 302.0], [12.8, 302.0], [12.9, 302.0], [13.0, 302.0], [13.1, 302.0], [13.2, 302.0], [13.3, 302.0], [13.4, 302.0], [13.5, 303.0], [13.6, 303.0], [13.7, 303.0], [13.8, 303.0], [13.9, 303.0], [14.0, 303.0], [14.1, 303.0], [14.2, 303.0], [14.3, 303.0], [14.4, 303.0], [14.5, 303.0], [14.6, 303.0], [14.7, 303.0], [14.8, 303.0], [14.9, 303.0], [15.0, 303.0], [15.1, 303.0], [15.2, 303.0], [15.3, 304.0], [15.4, 304.0], [15.5, 304.0], [15.6, 304.0], [15.7, 304.0], [15.8, 304.0], [15.9, 304.0], [16.0, 304.0], [16.1, 304.0], [16.2, 304.0], [16.3, 304.0], [16.4, 304.0], [16.5, 304.0], [16.6, 304.0], [16.7, 304.0], [16.8, 304.0], [16.9, 304.0], [17.0, 305.0], [17.1, 305.0], [17.2, 305.0], [17.3, 305.0], [17.4, 305.0], [17.5, 305.0], [17.6, 305.0], [17.7, 305.0], [17.8, 305.0], [17.9, 305.0], [18.0, 305.0], [18.1, 305.0], [18.2, 305.0], [18.3, 305.0], [18.4, 305.0], [18.5, 306.0], [18.6, 306.0], [18.7, 306.0], [18.8, 306.0], [18.9, 306.0], [19.0, 306.0], [19.1, 306.0], [19.2, 306.0], [19.3, 306.0], [19.4, 306.0], [19.5, 306.0], [19.6, 306.0], [19.7, 306.0], [19.8, 306.0], [19.9, 306.0], [20.0, 306.0], [20.1, 306.0], [20.2, 307.0], [20.3, 307.0], [20.4, 307.0], [20.5, 307.0], [20.6, 307.0], [20.7, 307.0], [20.8, 307.0], [20.9, 307.0], [21.0, 307.0], [21.1, 307.0], [21.2, 307.0], [21.3, 307.0], [21.4, 307.0], [21.5, 307.0], [21.6, 307.0], [21.7, 307.0], [21.8, 307.0], [21.9, 307.0], [22.0, 307.0], [22.1, 308.0], [22.2, 308.0], [22.3, 308.0], [22.4, 308.0], [22.5, 308.0], [22.6, 308.0], [22.7, 308.0], [22.8, 308.0], [22.9, 308.0], [23.0, 308.0], [23.1, 308.0], [23.2, 308.0], [23.3, 308.0], [23.4, 308.0], [23.5, 308.0], [23.6, 308.0], [23.7, 308.0], [23.8, 309.0], [23.9, 309.0], [24.0, 309.0], [24.1, 309.0], [24.2, 309.0], [24.3, 309.0], [24.4, 309.0], [24.5, 309.0], [24.6, 309.0], [24.7, 309.0], [24.8, 309.0], [24.9, 309.0], [25.0, 309.0], [25.1, 309.0], [25.2, 309.0], [25.3, 309.0], [25.4, 310.0], [25.5, 310.0], [25.6, 310.0], [25.7, 310.0], [25.8, 310.0], [25.9, 310.0], [26.0, 310.0], [26.1, 310.0], [26.2, 310.0], [26.3, 310.0], [26.4, 310.0], [26.5, 310.0], [26.6, 310.0], [26.7, 310.0], [26.8, 310.0], [26.9, 311.0], [27.0, 311.0], [27.1, 311.0], [27.2, 311.0], [27.3, 311.0], [27.4, 311.0], [27.5, 311.0], [27.6, 311.0], [27.7, 311.0], [27.8, 311.0], [27.9, 311.0], [28.0, 311.0], [28.1, 311.0], [28.2, 312.0], [28.3, 312.0], [28.4, 312.0], [28.5, 312.0], [28.6, 312.0], [28.7, 312.0], [28.8, 312.0], [28.9, 312.0], [29.0, 312.0], [29.1, 312.0], [29.2, 312.0], [29.3, 312.0], [29.4, 312.0], [29.5, 313.0], [29.6, 313.0], [29.7, 313.0], [29.8, 313.0], [29.9, 313.0], [30.0, 313.0], [30.1, 313.0], [30.2, 313.0], [30.3, 314.0], [30.4, 314.0], [30.5, 314.0], [30.6, 314.0], [30.7, 314.0], [30.8, 314.0], [30.9, 314.0], [31.0, 314.0], [31.1, 314.0], [31.2, 315.0], [31.3, 315.0], [31.4, 315.0], [31.5, 315.0], [31.6, 315.0], [31.7, 315.0], [31.8, 315.0], [31.9, 315.0], [32.0, 315.0], [32.1, 315.0], [32.2, 316.0], [32.3, 316.0], [32.4, 316.0], [32.5, 316.0], [32.6, 316.0], [32.7, 316.0], [32.8, 316.0], [32.9, 316.0], [33.0, 316.0], [33.1, 317.0], [33.2, 317.0], [33.3, 317.0], [33.4, 317.0], [33.5, 317.0], [33.6, 317.0], [33.7, 317.0], [33.8, 318.0], [33.9, 318.0], [34.0, 318.0], [34.1, 318.0], [34.2, 318.0], [34.3, 318.0], [34.4, 318.0], [34.5, 319.0], [34.6, 319.0], [34.7, 319.0], [34.8, 319.0], [34.9, 319.0], [35.0, 319.0], [35.1, 320.0], [35.2, 320.0], [35.3, 320.0], [35.4, 320.0], [35.5, 320.0], [35.6, 320.0], [35.7, 321.0], [35.8, 321.0], [35.9, 321.0], [36.0, 321.0], [36.1, 321.0], [36.2, 322.0], [36.3, 322.0], [36.4, 322.0], [36.5, 322.0], [36.6, 322.0], [36.7, 322.0], [36.8, 323.0], [36.9, 323.0], [37.0, 323.0], [37.1, 323.0], [37.2, 323.0], [37.3, 323.0], [37.4, 324.0], [37.5, 324.0], [37.6, 324.0], [37.7, 324.0], [37.8, 324.0], [37.9, 325.0], [38.0, 325.0], [38.1, 325.0], [38.2, 325.0], [38.3, 325.0], [38.4, 325.0], [38.5, 325.0], [38.6, 326.0], [38.7, 326.0], [38.8, 326.0], [38.9, 326.0], [39.0, 326.0], [39.1, 327.0], [39.2, 327.0], [39.3, 327.0], [39.4, 327.0], [39.5, 327.0], [39.6, 328.0], [39.7, 328.0], [39.8, 328.0], [39.9, 329.0], [40.0, 329.0], [40.1, 329.0], [40.2, 329.0], [40.3, 329.0], [40.4, 330.0], [40.5, 330.0], [40.6, 330.0], [40.7, 331.0], [40.8, 331.0], [40.9, 331.0], [41.0, 331.0], [41.1, 331.0], [41.2, 332.0], [41.3, 332.0], [41.4, 333.0], [41.5, 333.0], [41.6, 333.0], [41.7, 333.0], [41.8, 334.0], [41.9, 334.0], [42.0, 334.0], [42.1, 335.0], [42.2, 335.0], [42.3, 335.0], [42.4, 336.0], [42.5, 336.0], [42.6, 336.0], [42.7, 336.0], [42.8, 337.0], [42.9, 337.0], [43.0, 337.0], [43.1, 338.0], [43.2, 338.0], [43.3, 338.0], [43.4, 339.0], [43.5, 339.0], [43.6, 340.0], [43.7, 340.0], [43.8, 340.0], [43.9, 341.0], [44.0, 341.0], [44.1, 341.0], [44.2, 341.0], [44.3, 342.0], [44.4, 342.0], [44.5, 343.0], [44.6, 343.0], [44.7, 343.0], [44.8, 344.0], [44.9, 344.0], [45.0, 344.0], [45.1, 344.0], [45.2, 344.0], [45.3, 345.0], [45.4, 345.0], [45.5, 345.0], [45.6, 345.0], [45.7, 345.0], [45.8, 346.0], [45.9, 346.0], [46.0, 346.0], [46.1, 346.0], [46.2, 346.0], [46.3, 346.0], [46.4, 347.0], [46.5, 347.0], [46.6, 347.0], [46.7, 347.0], [46.8, 347.0], [46.9, 348.0], [47.0, 348.0], [47.1, 348.0], [47.2, 348.0], [47.3, 349.0], [47.4, 349.0], [47.5, 349.0], [47.6, 349.0], [47.7, 350.0], [47.8, 350.0], [47.9, 350.0], [48.0, 350.0], [48.1, 350.0], [48.2, 351.0], [48.3, 351.0], [48.4, 351.0], [48.5, 351.0], [48.6, 352.0], [48.7, 352.0], [48.8, 352.0], [48.9, 352.0], [49.0, 352.0], [49.1, 352.0], [49.2, 353.0], [49.3, 353.0], [49.4, 353.0], [49.5, 353.0], [49.6, 353.0], [49.7, 353.0], [49.8, 353.0], [49.9, 354.0], [50.0, 354.0], [50.1, 354.0], [50.2, 354.0], [50.3, 354.0], [50.4, 355.0], [50.5, 355.0], [50.6, 355.0], [50.7, 355.0], [50.8, 355.0], [50.9, 355.0], [51.0, 356.0], [51.1, 356.0], [51.2, 356.0], [51.3, 356.0], [51.4, 356.0], [51.5, 357.0], [51.6, 357.0], [51.7, 357.0], [51.8, 357.0], [51.9, 357.0], [52.0, 357.0], [52.1, 358.0], [52.2, 358.0], [52.3, 358.0], [52.4, 358.0], [52.5, 359.0], [52.6, 359.0], [52.7, 359.0], [52.8, 359.0], [52.9, 360.0], [53.0, 360.0], [53.1, 360.0], [53.2, 361.0], [53.3, 361.0], [53.4, 361.0], [53.5, 361.0], [53.6, 362.0], [53.7, 362.0], [53.8, 362.0], [53.9, 362.0], [54.0, 363.0], [54.1, 363.0], [54.2, 363.0], [54.3, 363.0], [54.4, 364.0], [54.5, 364.0], [54.6, 364.0], [54.7, 364.0], [54.8, 365.0], [54.9, 365.0], [55.0, 365.0], [55.1, 365.0], [55.2, 365.0], [55.3, 366.0], [55.4, 366.0], [55.5, 366.0], [55.6, 366.0], [55.7, 367.0], [55.8, 367.0], [55.9, 368.0], [56.0, 368.0], [56.1, 368.0], [56.2, 368.0], [56.3, 368.0], [56.4, 369.0], [56.5, 369.0], [56.6, 369.0], [56.7, 370.0], [56.8, 371.0], [56.9, 371.0], [57.0, 371.0], [57.1, 371.0], [57.2, 372.0], [57.3, 372.0], [57.4, 372.0], [57.5, 373.0], [57.6, 373.0], [57.7, 374.0], [57.8, 374.0], [57.9, 374.0], [58.0, 374.0], [58.1, 375.0], [58.2, 375.0], [58.3, 375.0], [58.4, 376.0], [58.5, 377.0], [58.6, 377.0], [58.7, 377.0], [58.8, 378.0], [58.9, 378.0], [59.0, 378.0], [59.1, 378.0], [59.2, 379.0], [59.3, 379.0], [59.4, 379.0], [59.5, 380.0], [59.6, 380.0], [59.7, 381.0], [59.8, 381.0], [59.9, 381.0], [60.0, 382.0], [60.1, 382.0], [60.2, 383.0], [60.3, 383.0], [60.4, 384.0], [60.5, 385.0], [60.6, 386.0], [60.7, 386.0], [60.8, 387.0], [60.9, 387.0], [61.0, 388.0], [61.1, 389.0], [61.2, 390.0], [61.3, 390.0], [61.4, 391.0], [61.5, 392.0], [61.6, 392.0], [61.7, 393.0], [61.8, 394.0], [61.9, 394.0], [62.0, 395.0], [62.1, 395.0], [62.2, 396.0], [62.3, 397.0], [62.4, 398.0], [62.5, 398.0], [62.6, 399.0], [62.7, 399.0], [62.8, 400.0], [62.9, 401.0], [63.0, 402.0], [63.1, 403.0], [63.2, 404.0], [63.3, 404.0], [63.4, 405.0], [63.5, 405.0], [63.6, 407.0], [63.7, 408.0], [63.8, 410.0], [63.9, 411.0], [64.0, 412.0], [64.1, 414.0], [64.2, 415.0], [64.3, 416.0], [64.4, 419.0], [64.5, 420.0], [64.6, 420.0], [64.7, 422.0], [64.8, 423.0], [64.9, 425.0], [65.0, 427.0], [65.1, 430.0], [65.2, 432.0], [65.3, 433.0], [65.4, 438.0], [65.5, 439.0], [65.6, 441.0], [65.7, 444.0], [65.8, 447.0], [65.9, 450.0], [66.0, 452.0], [66.1, 455.0], [66.2, 458.0], [66.3, 461.0], [66.4, 467.0], [66.5, 470.0], [66.6, 475.0], [66.7, 478.0], [66.8, 483.0], [66.9, 491.0], [67.0, 497.0], [67.1, 506.0], [67.2, 521.0], [67.3, 538.0], [67.4, 551.0], [67.5, 564.0], [67.6, 571.0], [67.7, 578.0], [67.8, 585.0], [67.9, 595.0], [68.0, 601.0], [68.1, 611.0], [68.2, 622.0], [68.3, 637.0], [68.4, 651.0], [68.5, 665.0], [68.6, 681.0], [68.7, 699.0], [68.8, 712.0], [68.9, 725.0], [69.0, 730.0], [69.1, 740.0], [69.2, 749.0], [69.3, 759.0], [69.4, 766.0], [69.5, 774.0], [69.6, 783.0], [69.7, 796.0], [69.8, 801.0], [69.9, 803.0], [70.0, 805.0], [70.1, 806.0], [70.2, 807.0], [70.3, 808.0], [70.4, 808.0], [70.5, 809.0], [70.6, 809.0], [70.7, 810.0], [70.8, 811.0], [70.9, 811.0], [71.0, 812.0], [71.1, 812.0], [71.2, 813.0], [71.3, 813.0], [71.4, 813.0], [71.5, 814.0], [71.6, 814.0], [71.7, 814.0], [71.8, 815.0], [71.9, 815.0], [72.0, 815.0], [72.1, 815.0], [72.2, 816.0], [72.3, 816.0], [72.4, 817.0], [72.5, 817.0], [72.6, 817.0], [72.7, 817.0], [72.8, 818.0], [72.9, 818.0], [73.0, 819.0], [73.1, 819.0], [73.2, 819.0], [73.3, 820.0], [73.4, 820.0], [73.5, 820.0], [73.6, 821.0], [73.7, 821.0], [73.8, 822.0], [73.9, 822.0], [74.0, 822.0], [74.1, 823.0], [74.2, 824.0], [74.3, 824.0], [74.4, 824.0], [74.5, 825.0], [74.6, 825.0], [74.7, 826.0], [74.8, 826.0], [74.9, 827.0], [75.0, 827.0], [75.1, 828.0], [75.2, 828.0], [75.3, 829.0], [75.4, 829.0], [75.5, 830.0], [75.6, 830.0], [75.7, 831.0], [75.8, 831.0], [75.9, 831.0], [76.0, 832.0], [76.1, 832.0], [76.2, 832.0], [76.3, 833.0], [76.4, 833.0], [76.5, 834.0], [76.6, 834.0], [76.7, 836.0], [76.8, 837.0], [76.9, 838.0], [77.0, 838.0], [77.1, 839.0], [77.2, 839.0], [77.3, 841.0], [77.4, 843.0], [77.5, 844.0], [77.6, 846.0], [77.7, 847.0], [77.8, 849.0], [77.9, 850.0], [78.0, 852.0], [78.1, 854.0], [78.2, 859.0], [78.3, 868.0], [78.4, 875.0], [78.5, 879.0], [78.6, 901.0], [78.7, 926.0], [78.8, 936.0], [78.9, 943.0], [79.0, 954.0], [79.1, 963.0], [79.2, 971.0], [79.3, 982.0], [79.4, 1001.0], [79.5, 1004.0], [79.6, 1008.0], [79.7, 1011.0], [79.8, 1015.0], [79.9, 1031.0], [80.0, 1043.0], [80.1, 1050.0], [80.2, 1056.0], [80.3, 1058.0], [80.4, 1059.0], [80.5, 1062.0], [80.6, 1063.0], [80.7, 1063.0], [80.8, 1064.0], [80.9, 1065.0], [81.0, 1065.0], [81.1, 1066.0], [81.2, 1066.0], [81.3, 1066.0], [81.4, 1067.0], [81.5, 1067.0], [81.6, 1067.0], [81.7, 1068.0], [81.8, 1068.0], [81.9, 1069.0], [82.0, 1069.0], [82.1, 1069.0], [82.2, 1069.0], [82.3, 1069.0], [82.4, 1070.0], [82.5, 1070.0], [82.6, 1070.0], [82.7, 1070.0], [82.8, 1071.0], [82.9, 1071.0], [83.0, 1071.0], [83.1, 1071.0], [83.2, 1072.0], [83.3, 1072.0], [83.4, 1072.0], [83.5, 1072.0], [83.6, 1073.0], [83.7, 1073.0], [83.8, 1073.0], [83.9, 1073.0], [84.0, 1073.0], [84.1, 1074.0], [84.2, 1074.0], [84.3, 1074.0], [84.4, 1074.0], [84.5, 1074.0], [84.6, 1074.0], [84.7, 1075.0], [84.8, 1075.0], [84.9, 1075.0], [85.0, 1075.0], [85.1, 1076.0], [85.2, 1076.0], [85.3, 1076.0], [85.4, 1076.0], [85.5, 1076.0], [85.6, 1077.0], [85.7, 1077.0], [85.8, 1077.0], [85.9, 1078.0], [86.0, 1078.0], [86.1, 1078.0], [86.2, 1078.0], [86.3, 1079.0], [86.4, 1079.0], [86.5, 1080.0], [86.6, 1080.0], [86.7, 1080.0], [86.8, 1081.0], [86.9, 1081.0], [87.0, 1082.0], [87.1, 1083.0], [87.2, 1083.0], [87.3, 1084.0], [87.4, 1085.0], [87.5, 1085.0], [87.6, 1085.0], [87.7, 1086.0], [87.8, 1086.0], [87.9, 1086.0], [88.0, 1086.0], [88.1, 1087.0], [88.2, 1087.0], [88.3, 1087.0], [88.4, 1088.0], [88.5, 1088.0], [88.6, 1089.0], [88.7, 1089.0], [88.8, 1089.0], [88.9, 1090.0], [89.0, 1090.0], [89.1, 1090.0], [89.2, 1090.0], [89.3, 1091.0], [89.4, 1091.0], [89.5, 1091.0], [89.6, 1091.0], [89.7, 1092.0], [89.8, 1092.0], [89.9, 1093.0], [90.0, 1093.0], [90.1, 1093.0], [90.2, 1093.0], [90.3, 1094.0], [90.4, 1094.0], [90.5, 1095.0], [90.6, 1095.0], [90.7, 1095.0], [90.8, 1096.0], [90.9, 1096.0], [91.0, 1096.0], [91.1, 1097.0], [91.2, 1097.0], [91.3, 1098.0], [91.4, 1098.0], [91.5, 1099.0], [91.6, 1099.0], [91.7, 1100.0], [91.8, 1100.0], [91.9, 1101.0], [92.0, 1101.0], [92.1, 1102.0], [92.2, 1103.0], [92.3, 1104.0], [92.4, 1106.0], [92.5, 1107.0], [92.6, 1108.0], [92.7, 1109.0], [92.8, 1111.0], [92.9, 1112.0], [93.0, 1114.0], [93.1, 1115.0], [93.2, 1116.0], [93.3, 1117.0], [93.4, 1119.0], [93.5, 1121.0], [93.6, 1124.0], [93.7, 1127.0], [93.8, 1130.0], [93.9, 1133.0], [94.0, 1137.0], [94.1, 1142.0], [94.2, 1146.0], [94.3, 1152.0], [94.4, 1156.0], [94.5, 1167.0], [94.6, 1175.0], [94.7, 1195.0], [94.8, 1213.0], [94.9, 1234.0], [95.0, 1248.0], [95.1, 1288.0], [95.2, 1318.0], [95.3, 1355.0], [95.4, 1411.0], [95.5, 1477.0], [95.6, 2000.0], [95.7, 2294.0], [95.8, 2955.0], [95.9, 5151.0], [96.0, 11471.0], [96.1, 11546.0], [96.2, 19592.0], [96.3, 19695.0], [96.4, 19843.0], [96.5, 20014.0], [96.6, 20347.0], [96.7, 20790.0], [96.8, 36000.0], [96.9, 36082.0], [97.0, 36150.0], [97.1, 36327.0], [97.2, 36383.0], [97.3, 36536.0], [97.4, 36781.0], [97.5, 36913.0], [97.6, 37139.0], [97.7, 68222.0], [97.8, 68278.0], [97.9, 68323.0], [98.0, 68334.0], [98.1, 68404.0], [98.2, 68428.0], [98.3, 68467.0], [98.4, 68497.0], [98.5, 68520.0], [98.6, 68560.0], [98.7, 68586.0], [98.8, 68628.0], [98.9, 68677.0], [99.0, 68725.0], [99.1, 68800.0], [99.2, 68872.0], [99.3, 68974.0], [99.4, 69022.0], [99.5, 69098.0], [99.6, 69124.0], [99.7, 69195.0], [99.8, 69258.0], [99.9, 69322.0]], "isOverall": false, "label": "Homepage", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 200.0, "maxY": 4355.0, "series": [{"data": [[600.0, 60.0], [700.0, 86.0], [800.0, 715.0], [900.0, 65.0], [1000.0, 991.0], [1100.0, 251.0], [1200.0, 32.0], [1300.0, 20.0], [1400.0, 12.0], [1500.0, 1.0], [1600.0, 2.0], [1700.0, 2.0], [1800.0, 1.0], [2000.0, 3.0], [2100.0, 1.0], [2200.0, 5.0], [2300.0, 2.0], [2400.0, 1.0], [2500.0, 2.0], [2600.0, 1.0], [2800.0, 1.0], [2900.0, 1.0], [3300.0, 3.0], [3800.0, 1.0], [3900.0, 1.0], [68500.0, 25.0], [68300.0, 21.0], [68700.0, 11.0], [68900.0, 11.0], [69100.0, 16.0], [69300.0, 8.0], [4400.0, 1.0], [4700.0, 1.0], [5100.0, 2.0], [5400.0, 1.0], [6900.0, 1.0], [7400.0, 2.0], [9800.0, 1.0], [11500.0, 10.0], [11400.0, 3.0], [11600.0, 1.0], [12200.0, 1.0], [12300.0, 1.0], [14200.0, 1.0], [19700.0, 5.0], [19600.0, 7.0], [20000.0, 6.0], [19500.0, 3.0], [19900.0, 5.0], [19800.0, 5.0], [20400.0, 3.0], [20200.0, 1.0], [20300.0, 2.0], [20500.0, 3.0], [20700.0, 2.0], [35900.0, 7.0], [36200.0, 6.0], [36300.0, 12.0], [36400.0, 5.0], [36700.0, 8.0], [36800.0, 3.0], [36100.0, 5.0], [36000.0, 13.0], [36600.0, 1.0], [36500.0, 3.0], [38000.0, 1.0], [37100.0, 7.0], [37200.0, 1.0], [36900.0, 5.0], [37000.0, 2.0], [200.0, 726.0], [68600.0, 19.0], [68400.0, 27.0], [68200.0, 12.0], [68800.0, 9.0], [69200.0, 12.0], [69000.0, 13.0], [69400.0, 4.0], [300.0, 4355.0], [400.0, 352.0], [500.0, 73.0]], "isOverall": false, "label": "Homepage", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 69400.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 6.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8064.0, "series": [{"data": [[0.0, 14.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 17.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 6.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 8064.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 11.909090909090907, "minX": 1.75714086E12, "maxY": 100.0, "series": [{"data": [[1.75714116E12, 97.38178633975478], [1.75714086E12, 45.678947368421035], [1.75714098E12, 100.0], [1.75714092E12, 97.88463611859851], [1.7571411E12, 100.0], [1.75714104E12, 100.0], [1.75714122E12, 11.909090909090907]], "isOverall": false, "label": "Amazon Users", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75714122E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 301.1666666666667, "minX": 1.0, "maxY": 37165.0, "series": [{"data": [[2.0, 37127.0], [3.0, 36788.0], [4.0, 36937.0], [6.0, 390.0], [8.0, 36152.0], [9.0, 18829.0], [10.0, 9710.25], [11.0, 36792.0], [12.0, 19127.0], [13.0, 12986.333333333334], [14.0, 9610.5], [15.0, 18924.5], [16.0, 9665.5], [17.0, 7823.4], [18.0, 18532.0], [19.0, 488.0], [20.0, 647.0], [21.0, 18382.833333333336], [22.0, 6661.0], [23.0, 567.3333333333334], [24.0, 818.5], [25.0, 833.3333333333334], [26.0, 864.6], [27.0, 831.0], [28.0, 687.1111111111111], [29.0, 871.6666666666666], [30.0, 887.0], [31.0, 709.4], [32.0, 494.375], [33.0, 696.5], [34.0, 532.375], [35.0, 765.8], [36.0, 612.0], [37.0, 638.7499999999999], [38.0, 566.1818181818181], [39.0, 792.2222222222222], [40.0, 621.0000000000001], [41.0, 307.0], [42.0, 487.6], [43.0, 408.59999999999997], [44.0, 491.42857142857144], [45.0, 674.9166666666667], [46.0, 559.3], [47.0, 527.9999999999999], [48.0, 587.125], [49.0, 779.0], [50.0, 557.2666666666665], [51.0, 562.9], [52.0, 602.1538461538462], [53.0, 450.44444444444446], [54.0, 305.8571428571429], [55.0, 558.0624999999998], [56.0, 564.0909090909091], [57.0, 561.2727272727274], [58.0, 669.6666666666666], [59.0, 631.2307692307693], [60.0, 492.6363636363637], [61.0, 591.0833333333334], [62.0, 633.3], [63.0, 617.1428571428571], [64.0, 655.7142857142857], [65.0, 504.92307692307696], [66.0, 590.6153846153845], [67.0, 493.92857142857144], [68.0, 577.2857142857142], [69.0, 621.8888888888889], [70.0, 500.38461538461536], [71.0, 606.8181818181818], [72.0, 640.4285714285714], [73.0, 694.0000000000001], [74.0, 713.6363636363636], [75.0, 631.1111111111112], [76.0, 604.6470588235294], [77.0, 590.1818181818182], [78.0, 1153.7], [79.0, 598.2380952380952], [80.0, 610.6666666666667], [81.0, 488.64285714285717], [82.0, 567.0666666666665], [83.0, 476.3199999999999], [84.0, 708.6875], [85.0, 370.75], [86.0, 453.4375], [87.0, 422.95], [88.0, 766.4], [89.0, 604.65], [90.0, 561.6315789473684], [91.0, 520.578947368421], [92.0, 380.7894736842105], [93.0, 301.1666666666667], [94.0, 551.4193548387096], [95.0, 356.2105263157895], [96.0, 447.4375], [97.0, 484.69230769230757], [98.0, 563.7307692307693], [99.0, 431.24], [100.0, 2762.224785483193], [1.0, 37165.0]], "isOverall": false, "label": "Homepage", "isController": false}, {"data": [[95.8748302678681, 2592.092334279722]], "isOverall": false, "label": "Homepage-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 41.06666666666667, "minX": 1.75714086E12, "maxY": 219624.13333333333, "series": [{"data": [[1.75714116E12, 107062.5], [1.75714086E12, 35625.0], [1.75714098E12, 72064.93333333333], [1.75714092E12, 219624.13333333333], [1.7571411E12, 111656.25], [1.75714104E12, 50243.816666666666], [1.75714122E12, 2062.5]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.75714116E12, 2131.733333333333], [1.75714086E12, 709.3333333333334], [1.75714098E12, 2049.6], [1.75714092E12, 6925.333333333333], [1.7571411E12, 2223.2], [1.75714104E12, 1041.6], [1.75714122E12, 41.06666666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75714122E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 436.1649595687321, "minX": 1.75714086E12, "maxY": 36522.545454545456, "series": [{"data": [[1.75714116E12, 4499.213660245179], [1.75714086E12, 594.7368421052636], [1.75714098E12, 2999.006375227686], [1.75714092E12, 436.1649595687321], [1.7571411E12, 5997.5852225021035], [1.75714104E12, 4976.231182795695], [1.75714122E12, 36522.545454545456]], "isOverall": false, "label": "Homepage", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75714122E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 428.6768194070075, "minX": 1.75714086E12, "maxY": 36522.18181818182, "series": [{"data": [[1.75714116E12, 4498.832749562166], [1.75714086E12, 594.3210526315793], [1.75714098E12, 2995.1448087431677], [1.75714092E12, 428.6768194070075], [1.7571411E12, 5997.225860621329], [1.75714104E12, 4975.804659498207], [1.75714122E12, 36522.18181818182]], "isOverall": false, "label": "Homepage", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75714122E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 24.67894736842104, "minX": 1.75714086E12, "maxY": 35912.13636363637, "series": [{"data": [[1.75714116E12, 3833.9938704028073], [1.75714086E12, 24.67894736842104], [1.75714098E12, 2518.9408014571954], [1.75714092E12, 31.492183288409734], [1.7571411E12, 5378.990764063819], [1.75714104E12, 4321.731182795701], [1.75714122E12, 35912.13636363637]], "isOverall": false, "label": "Homepage", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75714122E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 301.0, "minX": 1.75714092E12, "maxY": 68699.0, "series": [{"data": [[1.75714098E12, 68699.0], [1.75714092E12, 14200.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.75714098E12, 68699.0], [1.75714092E12, 1518.6000000000004]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.75714098E12, 68699.0], [1.75714092E12, 14200.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.75714098E12, 68699.0], [1.75714092E12, 11602.599999999993]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.75714098E12, 495.0], [1.75714092E12, 301.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.75714098E12, 4144.0], [1.75714092E12, 532.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75714098E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 304.0, "minX": 1.0, "maxY": 68699.0, "series": [{"data": [[35.0, 68699.0], [40.0, 14200.0], [48.0, 477.5], [49.0, 419.0], [50.0, 418.5], [53.0, 9871.0], [55.0, 481.0], [57.0, 515.0], [59.0, 1133.0], [15.0, 536.0], [63.0, 492.0], [65.0, 450.0], [68.0, 730.0], [69.0, 510.5], [17.0, 13542.5], [72.0, 810.0], [73.0, 600.0], [75.0, 370.0], [74.0, 474.0], [76.0, 478.0], [77.0, 561.0], [82.0, 1206.0], [86.0, 434.0], [22.0, 1291.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 320.5], [3.0, 877.5], [4.0, 574.0], [5.0, 348.0], [6.0, 308.5], [7.0, 812.0], [8.0, 310.0], [9.0, 375.5], [10.0, 314.5], [11.0, 433.0], [12.0, 353.5], [13.0, 1066.0], [14.0, 787.0], [15.0, 387.5], [16.0, 818.5], [17.0, 379.0], [18.0, 817.5], [19.0, 831.0], [20.0, 363.5], [21.0, 822.0], [22.0, 369.0], [23.0, 827.0], [24.0, 384.5], [25.0, 338.0], [26.0, 818.5], [27.0, 620.0], [28.0, 359.5], [29.0, 816.0], [30.0, 838.5], [31.0, 352.0], [32.0, 355.5], [33.0, 314.0], [35.0, 325.0], [34.0, 357.0], [36.0, 831.0], [37.0, 568.5], [38.0, 836.5], [39.0, 1068.0], [40.0, 372.0], [41.0, 830.0], [42.0, 309.0], [43.0, 345.5], [45.0, 806.0], [44.0, 314.5], [47.0, 814.0], [46.0, 326.5], [49.0, 343.0], [48.0, 347.0], [50.0, 354.0], [51.0, 814.0], [52.0, 342.5], [53.0, 389.0], [55.0, 351.5], [54.0, 345.0], [56.0, 307.5], [57.0, 361.5], [59.0, 685.0], [61.0, 304.0], [63.0, 385.5], [66.0, 318.5], [65.0, 355.0], [68.0, 337.0], [71.0, 323.0], [69.0, 346.0], [70.0, 358.0], [72.0, 347.0], [73.0, 347.0], [75.0, 334.0], [74.0, 344.0], [76.0, 353.0], [77.0, 346.5], [80.0, 327.0], [82.0, 595.0], [81.0, 312.0], [86.0, 378.0], [1.0, 329.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 86.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 304.0, "minX": 1.0, "maxY": 68678.0, "series": [{"data": [[35.0, 68678.0], [40.0, 1302.0], [48.0, 378.0], [49.0, 372.0], [50.0, 319.5], [53.0, 391.0], [55.0, 392.0], [57.0, 369.0], [59.0, 890.0], [15.0, 424.0], [63.0, 340.0], [65.0, 379.0], [68.0, 383.5], [69.0, 409.0], [17.0, 11931.5], [72.0, 630.0], [73.0, 350.0], [75.0, 357.0], [74.0, 457.0], [76.0, 402.0], [77.0, 363.0], [82.0, 840.0], [86.0, 376.0], [22.0, 961.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[2.0, 320.5], [3.0, 876.5], [4.0, 573.5], [5.0, 348.0], [6.0, 308.0], [7.0, 812.0], [8.0, 310.0], [9.0, 375.0], [10.0, 314.0], [11.0, 433.0], [12.0, 353.0], [13.0, 1066.0], [14.0, 787.0], [15.0, 387.5], [16.0, 818.0], [17.0, 379.0], [18.0, 817.5], [19.0, 830.0], [20.0, 363.0], [21.0, 822.0], [22.0, 368.0], [23.0, 826.5], [24.0, 384.5], [25.0, 338.0], [26.0, 818.5], [27.0, 619.5], [28.0, 359.5], [29.0, 815.5], [30.0, 838.0], [31.0, 352.0], [32.0, 355.0], [33.0, 314.0], [35.0, 325.0], [34.0, 357.0], [36.0, 830.5], [37.0, 568.0], [38.0, 836.5], [39.0, 1068.0], [40.0, 371.0], [41.0, 830.0], [42.0, 308.5], [43.0, 345.5], [45.0, 806.0], [44.0, 314.5], [47.0, 814.0], [46.0, 326.0], [49.0, 343.0], [48.0, 347.0], [50.0, 353.5], [51.0, 813.5], [52.0, 342.0], [53.0, 389.0], [55.0, 351.0], [54.0, 344.5], [56.0, 307.0], [57.0, 361.0], [59.0, 684.0], [61.0, 304.0], [63.0, 385.5], [66.0, 318.5], [65.0, 354.5], [68.0, 336.5], [71.0, 323.0], [69.0, 346.0], [70.0, 357.5], [72.0, 346.0], [73.0, 346.0], [75.0, 334.0], [74.0, 343.0], [76.0, 353.0], [77.0, 346.5], [80.0, 326.5], [82.0, 594.5], [81.0, 311.0], [86.0, 378.0], [1.0, 329.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 86.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 6.716666666666667, "minX": 1.75714086E12, "maxY": 62.65, "series": [{"data": [[1.75714116E12, 17.833333333333332], [1.75714086E12, 6.716666666666667], [1.75714098E12, 18.5], [1.75714092E12, 62.65], [1.7571411E12, 19.85], [1.75714104E12, 9.466666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75714116E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.1, "minX": 1.75714086E12, "maxY": 61.31666666666667, "series": [{"data": [[1.75714098E12, 0.1], [1.75714092E12, 0.5166666666666667]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.75714116E12, 19.033333333333335], [1.75714086E12, 6.333333333333333], [1.75714098E12, 18.2], [1.75714092E12, 61.31666666666667], [1.7571411E12, 19.85], [1.75714104E12, 9.3], [1.75714122E12, 0.36666666666666664]], "isOverall": false, "label": "503", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.75714122E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.1, "minX": 1.75714086E12, "maxY": 61.31666666666667, "series": [{"data": [[1.75714098E12, 0.1], [1.75714092E12, 0.5166666666666667]], "isOverall": false, "label": "Homepage-success", "isController": false}, {"data": [[1.75714116E12, 19.033333333333335], [1.75714086E12, 6.333333333333333], [1.75714098E12, 18.2], [1.75714092E12, 61.31666666666667], [1.7571411E12, 19.85], [1.75714104E12, 9.3], [1.75714122E12, 0.36666666666666664]], "isOverall": false, "label": "Homepage-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75714122E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.1, "minX": 1.75714086E12, "maxY": 61.31666666666667, "series": [{"data": [[1.75714098E12, 0.1], [1.75714092E12, 0.5166666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.75714116E12, 19.033333333333335], [1.75714086E12, 6.333333333333333], [1.75714098E12, 18.2], [1.75714092E12, 61.31666666666667], [1.7571411E12, 19.85], [1.75714104E12, 9.3], [1.75714122E12, 0.36666666666666664]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.75714122E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

