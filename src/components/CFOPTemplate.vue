<template>
	<table v-if="showtype == 0" class="table">
		<tbody>
			<tr v-for="(item, index) in f2ltable" v-bind:key="index">
				<td class="ctd" v-if="index == 0" colspan="3" rowspan="6">
					<table class="ctable">
						<tbody>
							<tr>
								<td colspan="10">
									<h2 class="ts">{{ cfopData.title }}CFOP孙氏中标版</h2>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[0])"><br><span class="s">{{ sun[0] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[1])"><br><span class="s">{{ sun[1] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[2])"><br><span class="s">{{ sun[2] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[3])"><br><span class="s">{{ sun[3] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[4])"><br><span class="s">{{ sun[4] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[5])"><br><span class="s">{{ sun[5] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[6])"><br><span class="s">{{ sun[6] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[7])"><br><span class="s">{{ sun[7] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[8])"><br><span class="s">{{ sun[8] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[9])"><br><span class="s">{{ sun[9] }}</span>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[10])"><br><span class="s">{{ sun[10] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[11])"><br><span class="s">{{ sun[11] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[12])"><br><span class="s">{{ sun[12] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[13])"><br><span class="s">{{ sun[13] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[14])"><br><span class="s">{{ sun[14] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[15])"><br><span class="s">{{ sun[15] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[16])"><br><span class="s">{{ sun[16] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[17])"><br><span class="s">{{ sun[17] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[18])"><br><span class="s">{{ sun[18] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[19])"><br><span class="s">{{ sun[19] }}</span>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[20])"><br><span class="s">{{ sun[20] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[21])"><br><span class="s">{{ sun[21] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[22])"><br><span class="s">{{ sun[22] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[23])"><br><span class="s">{{ sun[23] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[24])"><br><span class="s">{{ sun[24] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[25])"><br><span class="s">{{ sun[25] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[26])"><br><span class="s">{{ sun[26] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[27])"><br><span class="s">{{ sun[27] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[28])"><br><span class="s">{{ sun[28] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[29])"><br><span class="s">{{ sun[29] }}</span>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[30])"><br><span class="s">{{ sun[30] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[31])"><br><span class="s">{{ sun[31] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[32])"><br><span class="s">{{ sun[32] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[33])"><br><span class="s">{{ sun[33] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[34])"><br><span class="s">{{ sun[34] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[35])"><br><span class="s">{{ sun[35] }}</span>
								</td>
								<td class="dtd" colspan="4"><img class="imgheight" :src="getSignImgUrl('FA')"><img
										class="imgheight" :src="getSignImgUrl('=')"><img class="imgheight"
										:src="getSignImgUrl('F')"><img class="imgheight"
										:src="getSignImgUrl('F')"><br><span class="s">压再=压 压 ，以此类推</span></td>
							</tr>
							<tr>
								<td colspan="5">
									<div class="divleft"><img class="imgheight" src="../assets/cfop/cross.png"><br />
										<span class="s"><font size="4">C</font>ross</span>
									</div>
									<div class="divleft"><img class="imgheight" src="../assets/xcube3/forward.png">
									</div>
									<div class="divleft"><img class="imgheight" src="../assets/cfop/f2l.png"><br />
										<span class="s"><font size="4">F</font>2L</span>
									</div>
									<div class="divleft"><img class="imgheight" src="../assets/xcube3/forward.png">
									</div>
									<div class="divleft"><img class="imgheight" src="../assets/cfop//oll.png"><br />
										<span class="s"><font size="4">O</font>LL</span>
									</div>
									<div class="divleft"><img class="imgheight" src="../assets/xcube3/forward.png">
									</div>
									<div class="divleft"><img class="imgheight" src="../assets/cfop//pll.png"><br />
										<span class="s"><font size="4">P</font>LL</span>
									</div>
								</td>
								<td class="left s" colspan="5">
									<font size="4">{{ cfopData.sub_title }}</font><br /><text>{{ cfopData['description'] }}</text><br /><text>{{ cfopData['description1'] }}</text><br /><text>{{ cfopData['description2'] }}</text><br /><text>{{ cfopData['description3'] }}</text>
								</td>
							</tr>
						</tbody>
					</table>
				</td>
				<td class="atd" v-if="item[0].indexid != -1">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[0].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[0].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[0].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[0].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="atd s" v-if="item[0].indexid == -1">
					<font size="7">F2L</font>&emsp;前两层归位
				</td>
				<td class="atd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[1].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[1].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[1].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[1].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="atd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[2].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[2].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[2].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[2].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="atd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[3].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[3].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[3].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[3].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="atd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[4].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[4].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[4].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[4].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="atd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[5].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[5].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[5].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[5].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="atd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[6].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[6].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[6].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[6].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
			</tr>
			<tr v-for="(item, index) in op" v-bind:key="index">
				<td class="btd s" v-if="item[0].isname">
					<font size="7">OLL</font>&emsp;顶层面位
				</td>
				<td class="btd" v-if="!item[0].isname">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[0].indexid + 1 }}<br /><br />{{ cfopData[item[0].indextype][item[0].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[0].indextype][item[0].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[0].indextype][item[0].indexid]['id'], cfopData[item[0].indextype][item[0].indexid]['name'], item[0].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[0].indextype][item[0].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[1].indexid + 1 }}<br /><br />{{ cfopData[item[1].indextype][item[1].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[1].indextype][item[1].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[1].indextype][item[1].indexid]['id'], cfopData[item[1].indextype][item[1].indexid]['name'], item[1].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[1].indextype][item[1].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[2].indexid + 1 }}<br /><br />{{ cfopData[item[2].indextype][item[2].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[2].indextype][item[2].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[2].indextype][item[2].indexid]['id'], cfopData[item[2].indextype][item[2].indexid]['name'], item[2].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[2].indextype][item[2].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[3].indexid + 1 }}<br /><br />{{ cfopData[item[3].indextype][item[3].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[3].indextype][item[3].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[3].indextype][item[3].indexid]['id'], cfopData[item[3].indextype][item[3].indexid]['name'], item[3].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[3].indextype][item[3].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[4].indexid + 1 }}<br /><br />{{ cfopData[item[4].indextype][item[4].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[4].indextype][item[4].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[4].indextype][item[4].indexid]['id'], cfopData[item[4].indextype][item[4].indexid]['name'], item[4].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[4].indextype][item[4].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[5].indexid + 1 }}<br /><br />{{ cfopData[item[5].indextype][item[5].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[5].indextype][item[5].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[5].indextype][item[5].indexid]['id'], cfopData[item[5].indextype][item[5].indexid]['name'], item[5].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[5].indextype][item[5].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[6].indexid + 1 }}<br /><br />{{ cfopData[item[6].indextype][item[6].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[6].indextype][item[6].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[6].indextype][item[6].indexid]['id'], cfopData[item[6].indextype][item[6].indexid]['name'], item[6].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[6].indextype][item[6].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd s" v-if="item[7].isname">
					<font size="7">PLL</font>&emsp;顶层归位
				</td>
				<td class="btd" v-if="!item[7].isname">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[7].indexid + 1 }}<br /><br />{{ cfopData[item[7].indextype][item[7].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[7].indextype][item[7].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[7].indextype][item[7].indexid]['id'], cfopData[item[7].indextype][item[7].indexid]['name'], item[7].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[7].indextype][item[7].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[8].indexid + 1 }}<br /><br />{{ cfopData[item[8].indextype][item[8].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[8].indextype][item[8].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[8].indextype][item[8].indexid]['id'], cfopData[item[8].indextype][item[8].indexid]['name'], item[8].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[8].indextype][item[8].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[9].indexid + 1 }}<br /><br />{{ cfopData[item[9].indextype][item[9].indexid]['name'] }}
									</td>
									<td><img :class="getImageClass(cfopData[item[9].indextype][item[9].indexid]['rotate'])"
											:src="getOPLLImgUrl(cfopData[item[9].indextype][item[9].indexid]['id'], cfopData[item[9].indextype][item[9].indexid]['name'], item[9].indextype)">
									</td>
									<td class="left s">{{ cfopData[item[9].indextype][item[9].indexid]['zostr'] }}</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
			</tr>
		</tbody>
	</table>
	<!-- 	<table v-if="showtype == 1" class="table"><tbody>
		<tr v-for="(item,index) in f2ltable" v-bind:key="index">
			<td class="ctd" v-if="index == 0" colspan="3" rowspan="6">
				<table class="ctable"><tbody>
					<tr>
						<td colspan="10"><h2>{{ cfopData['title'] }}CFOP辛马斯特孙氏标记版</h2></td>
					</tr>
					<tr>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[0])"><br>{{ xsun[0] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[1])"><br>{{ xsun[1] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[2])"><br>{{ xsun[2] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[3])"><br>{{ xsun[3] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[4])"><br>{{ xsun[4] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[5])"><br>{{ xsun[5] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[6])"><br>{{ xsun[6] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[7])"><br>{{ xsun[7] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[8])"><br>{{ xsun[8] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[9])"><br>{{ xsun[9] }}</td>
					</tr>		
					<tr>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[10])"><br>{{ xsun[10] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[11])"><br>{{ xsun[11] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[12])"><br>{{ xsun[12] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[13])"><br>{{ xsun[13] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[14])"><br>{{ xsun[14] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[15])"><br>{{ xsun[15] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[16])"><br>{{ xsun[16] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[17])"><br>{{ xsun[17] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[18])"><br>{{ xsun[18] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[19])"><br>{{ xsun[19] }}</td>
					</tr>
					<tr>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[20])"><br>{{ xsun[20] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[21])"><br>{{ xsun[21] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[22])"><br>{{ xsun[22] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[23])"><br>{{ xsun[23] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[24])"><br>{{ xsun[24] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[25])"><br>{{ xsun[25] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[26])"><br>{{ xsun[26] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[27])"><br>{{ xsun[27] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[28])"><br>{{ xsun[28] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[29])"><br>{{ xsun[29] }}</td>
					</tr>
					<tr>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[30])"><br>{{ xsun[30] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[31])"><br>{{ xsun[31] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[32])"><br>{{ xsun[32] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[33])"><br>{{ xsun[33] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[34])"><br>{{ xsun[34] }}</td>
						<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[35])"><br>{{ xsun[35] }}</td>
						<td class="dtd" colspan="4"><img class="imgheight" :src="getSignImgUrl('FA')"><img class="imgheight" :src="getSignImgUrl('=')"><img class="imgheight" :src="getSignImgUrl('F')"><img class="imgheight" :src="getSignImgUrl('F')"><br>FA=F F ，以此类推</td>
					</tr>
					<tr>
						<td colspan="5">
							<div class="divleft"><img class="imgheight" src="../assets/cfop/cross.png"><br/><font size="5">C</font>ross</div>
							<div class="divleft"><img class="imgheight" src="../assets/xcube3/forward.png"></div>
							<div class="divleft"><img class="imgheight" src="../assets/cfop/f2l.png"><br/><font size="5">F</font>2L</div>
							<div class="divleft"><img class="imgheight" src="../assets/xcube3/forward.png"></div>
							<div class="divleft"><img class="imgheight" src="../assets/cfop//oll.png"><br/><font size="5">O</font>LL</div>
							<div class="divleft"><img class="imgheight" src="../assets/xcube3/forward.png"></div>
							<div class="divleft"><img class="imgheight" src="../assets/cfop//pll.png"><br/><font size="5">P</font>LL</div>
						</td><td class="left s" colspan="5"><font size="4">{{ cfopData['sub_title'] }}</font><br/>{{ cfopData['description'] }}</td>
					</tr>
				</tbody></table>
			</td>
			<td class="atd" v-if="item[0].indexid != -1"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[0].indexid+1}}<br/><br/>{{cfopData['f2l'][item[0].indexid]['name']}}</td>
							<td><img class="imgheight" :src="getf2lImgUrl(cfopData['f2l'][item[0].indexid]['id'])"></td>
							<td class="left s">{{cfopData['f2l'][item[0].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="atd" v-if="item[0].indexid == -1">
				<font size="7">f2l</font>&emsp;前两层归位
			</td>
			<td class="atd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[1].indexid+1}}<br/><br/>{{cfopData['f2l'][item[1].indexid]['name']}}</td>
							<td><img class="imgheight" :src="getf2lImgUrl(cfopData['f2l'][item[1].indexid]['id'])"></td>
							<td class="left s">{{cfopData['f2l'][item[1].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="atd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[2].indexid+1}}<br/><br/>{{cfopData['f2l'][item[2].indexid]['name']}}</td>
							<td><img class="imgheight" :src="getf2lImgUrl(cfopData['f2l'][item[2].indexid]['id'])"></td>
							<td class="left s">{{cfopData['f2l'][item[2].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="atd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[3].indexid+1}}<br/><br/>{{cfopData['f2l'][item[3].indexid]['name']}}</td>
							<td><img class="imgheight" :src="getf2lImgUrl(cfopData['f2l'][item[3].indexid]['id'])"></td>
							<td class="left s">{{cfopData['f2l'][item[3].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="atd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[4].indexid+1}}<br/><br/>{{cfopData['f2l'][item[4].indexid]['name']}}</td>
							<td><img class="imgheight" :src="getf2lImgUrl(cfopData['f2l'][item[4].indexid]['id'])"></td>
							<td class="left s">{{cfopData['f2l'][item[4].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="atd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[5].indexid+1}}<br/><br/>{{cfopData['f2l'][item[5].indexid]['name']}}</td>
							<td><img class="imgheight" :src="getf2lImgUrl(cfopData['f2l'][item[5].indexid]['id'])"></td>
							<td class="left s">{{cfopData['f2l'][item[5].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="atd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[6].indexid+1}}<br/><br/>{{cfopData['f2l'][item[6].indexid]['name']}}</td>
							<td><img class="imgheight" :src="getf2lImgUrl(cfopData['f2l'][item[6].indexid]['id'])"></td>
							<td class="left s">{{cfopData['f2l'][item[6].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
		</tr>
		<tr v-for="(item,index) in op" v-bind:key="index">
			<td class="btd" v-if="item[0].isname"><font size="7">OLL</font>&emsp;最后一层面位</td>
			<td class="btd" v-if="!item[0].isname"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[0].indexid+1}}<br/><br/>{{cfopData[item[0].indextype][item[0].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[0].indextype][item[0].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[0].indextype][item[0].indexid]['id'],cfopData[item[0].indextype][item[0].indexid]['name'], item[0].indextype)"></td>
							<td class="left s">{{cfopData[item[0].indextype][item[0].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[1].indexid+1}}<br/><br/>{{cfopData[item[1].indextype][item[1].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[1].indextype][item[1].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[1].indextype][item[1].indexid]['id'],cfopData[item[1].indextype][item[1].indexid]['name'], item[1].indextype)"></td>
							<td class="left s">{{cfopData[item[1].indextype][item[1].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[2].indexid+1}}<br/><br/>{{cfopData[item[2].indextype][item[2].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[2].indextype][item[2].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[2].indextype][item[2].indexid]['id'],cfopData[item[2].indextype][item[2].indexid]['name'], item[2].indextype)"></td>
							<td class="left s">{{cfopData[item[2].indextype][item[2].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[3].indexid+1}}<br/><br/>{{cfopData[item[3].indextype][item[3].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[3].indextype][item[3].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[3].indextype][item[3].indexid]['id'],cfopData[item[3].indextype][item[3].indexid]['name'], item[3].indextype)"></td>
							<td class="left s">{{cfopData[item[3].indextype][item[3].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[4].indexid+1}}<br/><br/>{{cfopData[item[4].indextype][item[4].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[4].indextype][item[4].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[4].indextype][item[4].indexid]['id'],cfopData[item[4].indextype][item[4].indexid]['name'], item[4].indextype)"></td>
							<td class="left s">{{cfopData[item[4].indextype][item[4].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[5].indexid+1}}<br/><br/>{{cfopData[item[5].indextype][item[5].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[5].indextype][item[5].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[5].indextype][item[5].indexid]['id'],cfopData[item[5].indextype][item[5].indexid]['name'], item[5].indextype)"></td>
							<td class="left s">{{cfopData[item[5].indextype][item[5].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[6].indexid+1}}<br/><br/>{{cfopData[item[6].indextype][item[6].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[6].indextype][item[6].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[6].indextype][item[6].indexid]['id'],cfopData[item[6].indextype][item[6].indexid]['name'], item[6].indextype)"></td>
							<td class="left s">{{cfopData[item[6].indextype][item[6].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd" v-if="item[7].isname"><font size="7">PLL</font>&emsp;最后一面旋转</td>
			<td class="btd" v-if="!item[7].isname"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[7].indexid+1}}<br/><br/>{{cfopData[item[7].indextype][item[7].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[7].indextype][item[7].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[7].indextype][item[7].indexid]['id'],cfopData[item[7].indextype][item[7].indexid]['name'], item[7].indextype)"></td>
							<td class="left s">{{cfopData[item[7].indextype][item[7].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[8].indexid+1}}<br/><br/>{{cfopData[item[8].indextype][item[8].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[8].indextype][item[8].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[8].indextype][item[8].indexid]['id'],cfopData[item[8].indextype][item[8].indexid]['name'], item[8].indextype)"></td>
							<td class="left s">{{cfopData[item[8].indextype][item[8].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
			<td class="btd"><div class="divcfop">
					<table><tbody>
						<tr>
							<td class="cfiptdleft s">{{item[9].indexid+1}}<br/><br/>{{cfopData[item[9].indextype][item[9].indexid]['name']}}</td>
							<td><img :class="getImageClass(cfopData[item[9].indextype][item[9].indexid]['rotate'])" :src="getOPLLImgUrl(cfopData[item[9].indextype][item[9].indexid]['id'],cfopData[item[9].indextype][item[9].indexid]['name'], item[9].indextype)"></td>
							<td class="left s">{{cfopData[item[9].indextype][item[9].indexid]['yostr']}}</td>
						</tr>
					</tbody></table>
				</div></td>
		</tr>
	</tbody></table> -->
</template>

<script>
import axios from 'axios';
export default {
	name: 'cfopTemplate',
	data() {
		var cfopData = JSON.parse(JSON.stringify({
			"title": "爱魔方吧",
			"sub_title": "CFOP：四步层先",
			"description": "Cross：底层十字",
			"description1": "F2L：前两层归位",
			"description2": "OLL：顶层面位",
			"description3": "PLL：顶层归位",
			"f2l": [{
				"id": 1,
				"name": "Aa",
				"rotate": 0,
				"sostr": "R' F R F'",
				"zostr": "下 压 上 提",
				"zopstr": "压 下 提 上",
				"yostr": "'R F R 'F",
				"yopstr": "F 'R 'F R"
			},
			{
				"id": 2,
				"name": "Ab",
				"rotate": 0,
				"sostr": "F R' F' R",
				"zostr": "压 下 提 上",
				"zopstr": "下 压 上 提",
				"yostr": "F 'R 'F R",
				"yopstr": "'R F R 'F"
			},
			{
				"id": 4,
				"name": "Ba",
				"rotate": 0,
				"sostr": "R U R'",
				"zostr": "上 勾 下",
				"zopstr": "上 回 下",
				"yostr": "R U 'R",
				"yopstr": "R 'U 'R"
			},
			{
				"id": 3,
				"name": "Bb",
				"rotate": 0,
				"sostr": "F' U' F",
				"zostr": "提 回 压",
				"zopstr": "提 勾 压",
				"yostr": "'F 'U F",
				"yopstr": "'F U F"
			},
			{
				"id": 40,
				"name": "Ca",
				"rotate": 0,
				"sostr": "R U' R' F R U R' U' F' R U' R'",
				"zostr": "上 回 下 压 上 勾 下 回 提 上 回 下",
				"zopstr": "上 勾 下 压 勾 上 回 下 提 上 勾 下",
				"yostr": "R 'U 'R F R U 'R 'U 'F R 'U 'R",
				"yopstr": "R U 'R F U R 'U 'R 'F R U 'R"
			},
			{
				"id": 41,
				"name": "Cb",
				"rotate": 0,
				"sostr": "R U F R U R' U' F' R'",
				"zostr": "上 勾 压 上 勾 下 回 提 下",
				"zopstr": "上 压 勾 上 回 下 提 回 下",
				"yostr": "R U F R U 'R 'U 'F 'R",
				"yopstr": "R F U R 'U 'R 'F 'U 'R"
			},
			{
				"id": 38,
				"name": "Da",
				"rotate": 0,
				"sostr": "R U R' U' R U双 R' U' R U R'",
				"zostr": "上 勾 下 回 上 勾再 下 回 上 勾 下",
				"zopstr": "上 回 下 勾 上 回再 下 勾 上 回 下",
				"yostr": "R U 'R 'U R UA 'R 'U R U 'R",
				"yopstr": "R 'U 'R U R 'UA 'R U R 'U 'R"
			},
			{
				"id": 39,
				"name": "Db",
				"rotate": 0,
				"sostr": "R U R' U双 R U' R' U R U R'",
				"zostr": "上 勾 下 勾再 上 回 下 勾 上 勾 下",
				"zopstr": "上 回 下 回 上 勾 下 回再 上 回 下",
				"yostr": "R U 'R UA R 'U 'R U R U 'R",
				"yopstr": "R 'U 'R 'U R U 'R 'UA R 'U 'R"
			},
			{
				"id": 25,
				"name": "Ea",
				"rotate": 0,
				"sostr": "R' F' R U R U' R' F",
				"zostr": "下 提 上 勾 上 回 下 压",
				"zopstr": "提 上 勾 下 回 下 压 上",
				"yostr": "'R 'F R U R 'U 'R F",
				"yopstr": "'F R U 'R 'U 'R F R"
			},
			{
				"id": 26,
				"name": "Eb",
				"rotate": 0,
				"sostr": "U R U' R' U' F' U F",
				"zostr": "勾 上 回 下 回 提 勾 压",
				"zopstr": "提 回 压 勾 上 勾 下 回",
				"yostr": "U R 'U 'R 'U 'F U F",
				"yopstr": "'F 'U F U R U 'R 'U"
			},
			{
				"id": 37,
				"name": "F",
				"rotate": 0,
				"sostr": "R双 U双 F R双 F' U双 R' U R'",
				"zostr": "上再 勾再 压 上再 提 勾再 下 勾 下",
				"zopstr": "上 回 上 回再 压 下再 提 回再 下再",
				"yostr": "RA UA F RA 'F UA 'R U 'R",
				"yopstr": "R 'U R 'UA F 'RA 'F 'UA 'RA"
			},
			{
				"id": 23,
				"name": "Ga",
				"rotate": 0,
				"sostr": "R U R' U双 R U R' U' R U R'",
				"zostr": "上 勾 下 勾再 上 勾 下 回 上 勾 下",
				"zopstr": "上 回 下 勾 上 回 下 回再 上 回 下",
				"yostr": "R U 'R UA R U 'R 'U R U 'R",
				"yopstr": "R 'U 'R U R 'U 'R 'UA R 'U 'R"
			},
			{
				"id": 24,
				"name": "Gb",
				"rotate": 0,
				"sostr": "F U R U' R' F' R U' R'",
				"zostr": "压 勾 上 回 下 提 上 回 下",
				"zopstr": "上 勾 下 压 上 勾 下 回 提",
				"yostr": "F U R 'U 'R 'F R 'U 'R",
				"yopstr": "R U 'R F R U 'R 'U 'F"
			},
			{
				"id": 17,
				"name": "Ha",
				"rotate": 0,
				"sostr": "R U双 R' U' R U R'",
				"zostr": "上 勾再 下 回 上 勾 下",
				"zopstr": "上 回 下 勾 上 回再 下",
				"yostr": "R UA 'R 'U R U 'R",
				"yopstr": "R 'U 'R U R 'UA 'R"
			},
			{
				"id": 18,
				"name": "Hb",
				"rotate": 0,
				"sostr": "R' F R F' R U' R' U R U' R'",
				"zostr": "下 压 上 提 上 回 下 勾 上 回 下",
				"zopstr": "上 勾 下 回 上 勾 下 压 下 提 上",
				"yostr": "'R F R 'F R 'U 'R U R 'U 'R",
				"yopstr": "R U 'R 'U R U 'R F 'R 'F R"
			},
			{
				"id": 15,
				"name": "Ia",
				"rotate": 0,
				"sostr": "R U R' U双 R U' R' U R U' R'",
				"zostr": "上 勾 下 勾再 上 回 下 勾 上 回 下",
				"zopstr": "上 勾 下 回 上 勾 下 回再 上 回 下",
				"yostr": "R U 'R UA R 'U 'R U R 'U 'R",
				"yopstr": "R U 'R 'U R U 'R 'UA R 'U 'R"
			},
			{
				"id": 16,
				"name": "Ib",
				"rotate": 0,
				"sostr": "R U' R' U双 F' U' F",
				"zostr": "上 回 下 勾再 提 回 压",
				"zopstr": "提 勾 压 回再 上 勾 下",
				"yostr": "R 'U 'R UA 'F 'U F",
				"yopstr": "'F U F 'UA R U 'R"
			},
			{
				"id": 27,
				"name": "Ja",
				"rotate": 0,
				"sostr": "R U' R' U R U' R'",
				"zostr": "上 回 下 勾 上 回 下",
				"zopstr": "上 勾 下 回 上 勾 下",
				"yostr": "R 'U 'R U R 'U 'R",
				"yopstr": "R U 'R 'U R U 'R"
			},
			{
				"id": 28,
				"name": "Jb",
				"rotate": 0,
				"sostr": "R U R' U' F R' F' R",
				"zostr": "上 勾 下 回 压 下 提 上",
				"zopstr": "下 压 上 提 勾 上 回 下",
				"yostr": "R U 'R 'U F 'R 'F R",
				"yopstr": "'R F R 'F U R 'U 'R"
			},
			{
				"id": 14,
				"name": "Ka",
				"rotate": 0,
				"sostr": "U' R U' R' U R U R'",
				"zostr": "回 上 回 下 勾 上 勾 下",
				"zopstr": "上 回 下 回 上 勾 下 勾",
				"yostr": "'U R 'U 'R U R U 'R",
				"yopstr": "R 'U 'R 'U R U 'R U"
			},
			{
				"id": 13,
				"name": "Kb",
				"rotate": 0,
				"sostr": "M' U' R U R' U' R U双 r'",
				"zostr": "直 回 上 勾 下 回 上 勾再 双下",
				"zopstr": "双上 回再 下 勾 上 回 下 勾 竖",
				"yostr": "'M 'U R U 'R 'U R UA 2'R",
				"yopstr": "2R 'UA 'R U R 'U 'R U M"
			},
			{
				"id": 30,
				"name": "La",
				"rotate": 0,
				"sostr": "R U R' U' R U R'",
				"zostr": "上 勾 下 回 上 勾 下",
				"zopstr": "上 回 下 勾 上 回 下",
				"yostr": "R U 'R 'U R U 'R",
				"yopstr": "R 'U 'R U R 'U 'R"
			},
			{
				"id": 29,
				"name": "Lb",
				"rotate": 0,
				"sostr": "R' F R F' R' F R F'",
				"zostr": "下 压 上 提 下 压 上 提",
				"zopstr": "压 下 提 上 压 下 提 上",
				"yostr": "'R F R 'F 'R F R 'F",
				"yopstr": "F 'R 'F R F 'R 'F R"
			},
			{
				"id": 7,
				"name": "Ma",
				"rotate": 0,
				"sostr": "U' R U双 R' U双 R U' R'",
				"zostr": "回 上 勾再 下 勾再 上 回 下",
				"zopstr": "上 勾 下 回再 上 回再 下 勾",
				"yostr": "'U R UA 'R UA R 'U 'R",
				"yopstr": "R U 'R 'UA R 'UA 'R U"
			},
			{
				"id": 8,
				"name": "Mb",
				"rotate": 0,
				"sostr": "U F' U双 F U双 F' U F",
				"zostr": "勾 提 勾再 压 勾再 提 勾 压",
				"zopstr": "提 回 压 回再 提 回再 压 回",
				"yostr": "U 'F UA F UA 'F U F",
				"yopstr": "'F 'U F 'UA 'F 'UA F 'U"
			},
			{
				"id": 21,
				"name": "Pa",
				"rotate": 0,
				"sostr": "U双 R U R' U R U' R'",
				"zostr": "勾再 上 勾 下 勾 上 回 下",
				"zopstr": "上 勾 下 回 上 回 下 回再",
				"yostr": "UA R U 'R U R 'U 'R",
				"yopstr": "R U 'R 'U R 'U 'R 'UA"
			},
			{
				"id": 22,
				"name": "Pb",
				"rotate": 0,
				"sostr": "r U' r' U双 r U r'",
				"zostr": "双上 回 双下 勾再 双上 勾 双下",
				"zopstr": "双上 回 双下 回再 双上 勾 双下",
				"yostr": "2R 'U 2'R UA 2R U 2'R",
				"yopstr": "2R 'U 2'R 'UA 2R U 2'R"
			},
			{
				"id": 19,
				"name": "Qa",
				"rotate": 0,
				"sostr": "U R U双 R' U R U' R'",
				"zostr": "勾 上 勾再 下 勾 上 回 下",
				"zopstr": "上 勾 下 回 上 回再 下 回",
				"yostr": "U R UA 'R U R 'U 'R",
				"yopstr": "R U 'R 'U R 'UA 'R 'U"
			},
			{
				"id": 20,
				"name": "Qb",
				"rotate": 0,
				"sostr": "U' R U' R双 F R F' R U' R'",
				"zostr": "回 上 回 上再 压 上 提 上 回 下",
				"zopstr": "上 勾 下 压 下 提 下再 勾 下 勾",
				"yostr": "'U R 'U RA F R 'F R 'U 'R",
				"yopstr": "R U 'R F 'R 'F 'RA U 'R U"
			},
			{
				"id": 10,
				"name": "Ra",
				"rotate": 0,
				"sostr": "U' R U R' U R U R'",
				"zostr": "回 上 勾 下 勾 上 勾 下",
				"zopstr": "上 回 下 回 上 回 下 勾",
				"yostr": "'U R U 'R U R U 'R",
				"yopstr": "R 'U 'R 'U R 'U 'R U"
			},
			{
				"id": 9,
				"name": "Rb",
				"rotate": 0,
				"sostr": "U' R U' R' U F' U' F",
				"zostr": "回 上 回 下 勾 提 回 压",
				"zopstr": "提 勾 压 回 上 勾 下 勾",
				"yostr": "'U R 'U 'R U 'F 'U F",
				"yopstr": "'F U F 'U R U 'R U"
			},
			{
				"id": 32,
				"name": "S",
				"rotate": 0,
				"sostr": "R U R' U' R U R' U' R U R'",
				"zostr": "上 勾 下 回 上 勾 下 回 上 勾 下",
				"zopstr": "上 回 下 勾 上 回 下 勾 上 回 下",
				"yostr": "R U 'R 'U R U 'R 'U R U 'R",
				"yopstr": "R 'U 'R U R 'U 'R U R 'U 'R"
			},
			{
				"id": 31,
				"name": "T",
				"rotate": 0,
				"sostr": "U' R' F R F' R U' R'",
				"zostr": "回 下 压 上 提 上 回 下",
				"zopstr": "上 勾 下 压 下 提 上 勾",
				"yostr": "'U 'R F R 'F R 'U 'R",
				"yopstr": "R U 'R F 'R 'F R U"
			},
			{
				"id": 33,
				"name": "Ua",
				"rotate": 0,
				"sostr": "U' R U' R' U双 R U' R'",
				"zostr": "回 上 回 下 勾再 上 回 下",
				"zopstr": "上 勾 下 回再 上 勾 下 勾",
				"yostr": "'U R 'U 'R UA R 'U 'R",
				"yopstr": "R U 'R 'UA R U 'R U"
			},
			{
				"id": 34,
				"name": "Ub",
				"rotate": 0,
				"sostr": "U R U R' U双 R U R'",
				"zostr": "勾 上 勾 下 勾再 上 勾 下",
				"zopstr": "上 回 下 回再 上 回 下 回",
				"yostr": "U R U 'R UA R U 'R",
				"yopstr": "R 'U 'R 'UA R 'U 'R 'U"
			},
			{
				"id": 35,
				"name": "Va",
				"rotate": 0,
				"sostr": "U' R U R' U F' U' F",
				"zostr": "回 上 勾 下 勾 提 回 压",
				"zopstr": "提 勾 压 回 上 回 下 勾",
				"yostr": "'U R U 'R U 'F 'U F",
				"yopstr": "'F U F 'U R 'U 'R U"
			},
			{
				"id": 36,
				"name": "Vb",
				"rotate": 0,
				"sostr": "U双 R' F R F' U双 R U R'",
				"zostr": "勾再 下 压 上 提 勾再 上 勾 下",
				"zopstr": "上 回 下 回再 压 下 提 上 回再",
				"yostr": "UA 'R F R 'F UA R U 'R",
				"yopstr": "R 'U 'R 'UA F 'R 'F R 'UA"
			},
			{
				"id": 5,
				"name": "Wa",
				"rotate": 0,
				"sostr": "U' R U R' U双 R U' R'",
				"zostr": "回 上 勾 下 勾再 上 回 下",
				"zopstr": "上 勾 下 回再 上 回 下 勾",
				"yostr": "'U R U 'R UA R 'U 'R",
				"yopstr": "R U 'R 'UA R 'U 'R U"
			},
			{
				"id": 6,
				"name": "Wb",
				"rotate": 0,
				"sostr": "U F' U' F U双 F' U F",
				"zostr": "勾 提 回 压 勾再 提 勾 压",
				"zopstr": "提 回 压 回再 提 勾 压 回",
				"yostr": "U 'F 'U F UA 'F U F",
				"yopstr": "'F 'U F 'UA 'F U F 'U"
			},
			{
				"id": 12,
				"name": "Xa",
				"rotate": 0,
				"sostr": "R U' R' U R U' R' U双 R U' R'",
				"zostr": "上 回 下 勾 上 回 下 勾再 上 回 下",
				"zopstr": "上 勾 下 回再 上 勾 下 回 上 勾 下",
				"yostr": "R 'U 'R U R 'U 'R UA R 'U 'R",
				"yopstr": "R U 'R 'UA R U 'R 'U R U 'R"
			},
			{
				"id": 11,
				"name": "Xb",
				"rotate": 0,
				"sostr": "U' R U双 R' U F' U' F",
				"zostr": "回 上 勾再 下 勾 提 回 压",
				"zopstr": "提 勾 压 回 上 回再 下 勾",
				"yostr": "'U R UA 'R U 'F 'U F",
				"yopstr": "'F U F 'U R 'UA 'R U"
			}
			],
			"oll": [{
				"id": 28,
				"name": "A",
				"rotate": 0,
				"sostr": "r U R' U' M U R U' R'",
				"zostr": "双上 勾 下 回 竖 勾 上 回 下",
				"zopstr": "上 勾 下 回 直 勾 上 回 双下",
				"yostr": "2R U 'R 'U M U R 'U 'R",
				"yopstr": "R U 'R 'U 'M U R 'U 2'R"
			},
			{
				"id": 57,
				"name": "B",
				"rotate": 0,
				"sostr": "R U R' U' M' U R U' r'",
				"zostr": "上 勾 下 回 直 勾 上 回 双下",
				"zopstr": "双上 勾 下 回 竖 勾 上 回 下",
				"yostr": "R U 'R 'U 'M U R 'U 2'R",
				"yopstr": "2R U 'R 'U M U R 'U 'R"
			},
			{
				"id": 34,
				"name": "CT",
				"rotate": 180,
				"sostr": "R U R双 U' R' F R U R U' F'",
				"zostr": "上 勾 上再 回 下 压 上 勾 上 回 提",
				"zopstr": "压 勾 下 回 下 提 上 勾 下再 回 下",
				"yostr": "R U RA 'U 'R F R U R 'U 'F",
				"yopstr": "F U 'R 'U 'R 'F R U 'RA 'U 'R"
			},
			{
				"id": 46,
				"name": "CU",
				"rotate": 0,
				"sostr": "R' U' R' F R F' U R",
				"zostr": "下 回 下 压 上 提 勾 上",
				"zopstr": "下 回 压 下 提 上 勾 上",
				"yostr": "'R 'U 'R F R 'F U R",
				"yopstr": "'R 'U F 'R 'F R U R"
			},
			{
				"id": 1,
				"name": "DH",
				"rotate": 0,
				"sostr": "R U双 R双 F R F' U双 R' F R F'",
				"zostr": "上 勾再 上再 压 上 提 勾再 下 压 上 提",
				"zopstr": "压 下 提 上 回再 压 下 提 下再 回再 下",
				"yostr": "R UA RA F R 'F UA 'R F R 'F",
				"yopstr": "F 'R 'F R 'UA F 'R 'F 'RA 'UA 'R"
			},
			{
				"id": 17,
				"name": "DL",
				"rotate": 0,
				"sostr": "R U R' U R' F R F' U双 R' F R F'",
				"zostr": "上 勾 下 勾 下 压 上 提 勾再 下 压 上 提",
				"zopstr": "压 下 提 上 回再 压 下 提 上 回 上 回 下",
				"yostr": "R U 'R U 'R F R 'F UA 'R F R 'F",
				"yopstr": "F 'R 'F R 'UA F 'R 'F R 'U R 'U 'R"
			},
			{
				"id": 2,
				"name": "DPi",
				"rotate": 0,
				"sostr": "F R U R' U' F' f R U R' U' f'",
				"zostr": "压 上 勾 下 回 提 双压 上 勾 下 回 双提",
				"zopstr": "双压 勾 上 回 下 双提 压 勾 上 回 下 提",
				"yostr": "F R U 'R 'U 'F 2F R U 'R 'U 2'F",
				"yopstr": "2F U R 'U 'R 2'F F U R 'U 'R 'F"
			},
			{
				"id": 3,
				"name": "DSa",
				"rotate": 270,
				"sostr": "f R U R' U' f' U' F R U R' U' F'",
				"zostr": "双压 上 勾 下 回 双提 回 压 上 勾 下 回 提",
				"zopstr": "压 勾 上 回 下 提 勾 双压 勾 上 回 下 双提",
				"yostr": "2F R U 'R 'U 2'F 'U F R U 'R 'U 'F",
				"yopstr": "F U R 'U 'R 'F U 2F U R 'U 'R 2'F"
			},
			{
				"id": 4,
				"name": "DSb",
				"rotate": 270,
				"sostr": "f R U R' U' f' U F R U R' U' F'",
				"zostr": "双压 上 勾 下 回 双提 勾 压 上 勾 下 回 提",
				"zopstr": "压 勾 上 回 下 提 回 双压 勾 上 回 下 双提",
				"yostr": "2F R U 'R 'U 2'F U F R U 'R 'U 'F",
				"yopstr": "F U R 'U 'R 'F 'U 2F U R 'U 'R 2'F"
			},
			{
				"id": 19,
				"name": "DT",
				"rotate": 0,
				"sostr": "M U R U R' U' M' R' F R F'",
				"zostr": "竖 勾 上 勾 下 回 直 下 压 上 提",
				"zopstr": "压 下 提 上 竖 勾 上 回 下 回 直",
				"yostr": "M U R U 'R 'U 'M 'R F R 'F",
				"yopstr": "F 'R 'F R M U R 'U 'R 'U 'M"
			},
			{
				"id": 18,
				"name": "DU",
				"rotate": 0,
				"sostr": "r U R' U R U双 r双 U' R U' R' U双 r",
				"zostr": "双上 勾 下 勾 上 勾再 双上再 回 上 回 下 勾再 双上",
				"zopstr": "双下 回再 上 勾 下 勾 双下再 回再 下 回 上 回 双下",
				"yostr": "2R U 'R U R UA 2RA 'U R 'U 'R UA 2R",
				"yopstr": "2'R 'UA R U 'R U 2'RA 'UA 'R 'U R 'U 2'R"
			},
			{
				"id": 54,
				"name": "Ea",
				"rotate": 0,
				"sostr": "r U R' U R U' R' U R U双 r'",
				"zostr": "双上 勾 下 勾 上 回 下 勾 上 勾再 双下",
				"zopstr": "双上 回再 下 回 上 勾 下 回 上 回 双下",
				"yostr": "2R U 'R U R 'U 'R U R UA 2'R",
				"yopstr": "2R 'UA 'R 'U R U 'R 'U R 'U 2'R"
			},
			{
				"id": 53,
				"name": "Eb",
				"rotate": 0,
				"sostr": "r' U' R U' R' U R U' R' U双 r",
				"zostr": "双下 回 上 回 下 勾 上 回 下 勾再 双上",
				"zopstr": "双下 回再 上 勾 下 回 上 勾 下 勾 双上",
				"yostr": "2'R 'U R 'U 'R U R 'U 'R UA 2R",
				"yopstr": "2'R 'UA R U 'R 'U R U 'R U 2R"
			},
			{
				"id": 30,
				"name": "Fa",
				"rotate": 180,
				"sostr": "F U R U双 R' U' R U双 R' U' F'",
				"zostr": "压 勾 上 勾再 下 回 上 勾再 下 回 提",
				"zopstr": "压 勾 上 回再 下 勾 上 回再 下 回 提",
				"yostr": "F U R UA 'R 'U R UA 'R 'U 'F",
				"yopstr": "F U R 'UA 'R U R 'UA 'R 'U 'F"
			},
			{
				"id": 29,
				"name": "Fb",
				"rotate": 0,
				"sostr": "M U R U R' U' R' F R F' M'",
				"zostr": "竖 勾 上 勾 下 回 下 压 上 提 直",
				"zopstr": "竖 压 下 提 上 勾 上 回 下 回 直",
				"yostr": "M U R U 'R 'U 'R F R 'F 'M",
				"yopstr": "M F 'R 'F R U R 'U 'R 'U 'M"
			},
			{
				"id": 41,
				"name": "Ga",
				"rotate": 180,
				"sostr": "R U R' U R U双 R' F R U R' U' F'",
				"zostr": "上 勾 下 勾 上 勾再 下 压 上 勾 下 回 提",
				"zopstr": "压 勾 上 回 下 提 上 回再 下 回 上 回 下",
				"yostr": "R U 'R U R UA 'R F R U 'R 'U 'F",
				"yopstr": "F U R 'U 'R 'F R 'UA 'R 'U R 'U 'R"
			},
			{
				"id": 42,
				"name": "Gb",
				"rotate": 0,
				"sostr": "R' U' R U' R' U双 R F R U R' U' F'",
				"zostr": "下 回 上 回 下 勾再 上 压 上 勾 下 回 提",
				"zopstr": "压 勾 上 回 下 提 下 回再 上 勾 下 勾 上",
				"yostr": "'R 'U R 'U 'R UA R F R U 'R 'U 'F",
				"yopstr": "F U R 'U 'R 'F 'R 'UA R U 'R U R"
			},
			{
				"id": 21,
				"name": "H",
				"rotate": 270,
				"sostr": "R U双 R' U' R U R' U' R U' R'",
				"zostr": "上 勾再 下 回 上 勾 下 回 上 回 下",
				"zopstr": "上 勾 下 勾 上 回 下 勾 上 回再 下",
				"yostr": "R UA 'R 'U R U 'R 'U R 'U 'R",
				"yopstr": "R U 'R U R 'U 'R U R 'UA 'R"
			},
			{
				"id": 56,
				"name": "Ia",
				"rotate": 0,
				"sostr": "r U r' U R U' R' U R U' R' r U' r'",
				"zostr": "双上 勾 双下 勾 上 回 下 勾 上 回 下 双上 回 双下",
				"zopstr": "双上 勾 双下 上 勾 下 回 上 勾 下 回 双上 回 双下",
				"yostr": "2R U 2'R U R 'U 'R U R 'U 'R 2R 'U 2'R",
				"yopstr": "2R U 2'R R U 'R 'U R U 'R 'U 2R 'U 2'R"
			},
			{
				"id": 51,
				"name": "Ib",
				"rotate": 0,
				"sostr": "f R U R' U' R U R' U' f'",
				"zostr": "双压 上 勾 下 回 上 勾 下 回 双提",
				"zopstr": "双压 勾 上 回 下 勾 上 回 下 双提",
				"yostr": "2F R U 'R 'U R U 'R 'U 2'F",
				"yopstr": "2F U R 'U 'R U R 'U 'R 2'F"
			},
			{
				"id": 52,
				"name": "Ic",
				"rotate": 0,
				"sostr": "R U R' U R d' R U' R' F'",
				"zostr": "上 勾 下 勾 上 双旋 上 回 下 提",
				"zopstr": "压 上 勾 下 双拨 下 回 上 回 下",
				"yostr": "R U 'R U R 2'D R 'U 'R 'F",
				"yopstr": "F R U 'R 2D 'R 'U R 'U 'R"
			},
			{
				"id": 55,
				"name": "Id",
				"rotate": 0,
				"sostr": "R U双 R双 U' R U' R' U双 F R F'",
				"zostr": "上 勾再 上再 回 上 回 下 勾再 压 上 提",
				"zopstr": "压 下 提 回再 上 勾 下 勾 下再 回再 下",
				"yostr": "R UA RA 'U R 'U 'R UA F R 'F",
				"yopstr": "F 'R 'F 'UA R U 'R U 'RA 'UA 'R"
			},
			{
				"id": 15,
				"name": "Ja",
				"rotate": 0,
				"sostr": "r' U' r R' U' R U r' U r",
				"zostr": "双下 回 双上 下 回 上 勾 双下 勾 双上",
				"zopstr": "双下 回 双上 回 下 勾 上 双下 勾 双上",
				"yostr": "2'R 'U 2R 'R 'U R U 2'R U 2R",
				"yopstr": "2'R 'U 2R 'U 'R U R 2'R U 2R"
			},
			{
				"id": 14,
				"name": "Jb",
				"rotate": 0,
				"sostr": "R' F R U R' F' R F U' F'",
				"zostr": "下 压 上 勾 下 提 上 压 回 提",
				"zopstr": "压 勾 提 下 压 上 回 下 提 上",
				"yostr": "'R F R U 'R 'F R F 'U 'F",
				"yopstr": "F U 'F 'R F R 'U 'R 'F R"
			},
			{
				"id": 35,
				"name": "Ka",
				"rotate": 0,
				"sostr": "R U双 R双 F R F' R U双 R'",
				"zostr": "上 勾再 上再 压 上 提 上 勾再 下",
				"zopstr": "上 回再 下 压 下 提 下再 回再 下",
				"yostr": "R UA RA F R 'F R UA 'R",
				"yopstr": "R 'UA 'R F 'R 'F 'RA 'UA 'R"
			},
			{
				"id": 37,
				"name": "Kb",
				"rotate": 0,
				"sostr": "F R U' R' U' R U R' F'",
				"zostr": "压 上 回 下 回 上 勾 下 提",
				"zopstr": "压 上 回 下 勾 上 勾 下 提",
				"yostr": "F R 'U 'R 'U R U 'R 'F",
				"yopstr": "F R 'U 'R U R U 'R 'F"
			},
			{
				"id": 25,
				"name": "L",
				"rotate": 90,
				"sostr": "F' r U R' U' r' F R",
				"zostr": "提 双上 勾 下 回 双下 压 上",
				"zopstr": "下 提 双上 勾 上 回 双下 压",
				"yostr": "'F 2R U 'R 'U 2'R F R",
				"yopstr": "'R 'F 2R U R 'U 2'R F"
			},
			{
				"id": 16,
				"name": "La",
				"rotate": 0,
				"sostr": "r U r' R U R' U' r U' r'",
				"zostr": "双上 勾 双下 上 勾 下 回 双上 回 双下",
				"zopstr": "双上 勾 双下 勾 上 回 下 双上 回 双下",
				"yostr": "2R U 2'R R U 'R 'U 2R 'U 2'R",
				"yopstr": "2R U 2'R U R 'U 'R 2R 'U 2'R"
			},
			{
				"id": 13,
				"name": "Lb",
				"rotate": 0,
				"sostr": "r U' r' U' r U r' F' U F",
				"zostr": "双上 回 双下 回 双上 勾 双下 提 勾 压",
				"zopstr": "提 回 压 双上 回 双下 勾 双上 勾 双下",
				"yostr": "2R 'U 2'R 'U 2R U 2'R 'F U F",
				"yopstr": "'F 'U F 2R 'U 2'R U 2R U 2'R"
			},
			{
				"id": 11,
				"name": "Ma",
				"rotate": 0,
				"sostr": "r' R双 U R' U R U双 R' U M'",
				"zostr": "双下 上再 勾 下 勾 上 勾再 下 勾 直",
				"zopstr": "竖 回 上 回再 下 回 上 回 下再 双上",
				"yostr": "2'R RA U 'R U R UA 'R U 'M",
				"yopstr": "M 'U R 'UA 'R 'U R 'U 'RA 2R"
			},
			{
				"id": 12,
				"name": "Mb",
				"rotate": 0,
				"sostr": "F R U R' U' F' U F R U R' U' F'",
				"zostr": "压 上 勾 下 回 提 勾 压 上 勾 下 回 提",
				"zopstr": "压 勾 上 回 下 提 回 压 勾 上 回 下 提",
				"yostr": "F R U 'R 'U 'F U F R U 'R 'U 'F",
				"yopstr": "F U R 'U 'R 'F 'U F U R 'U 'R 'F"
			},
			{
				"id": 7,
				"name": "Na",
				"rotate": 0,
				"sostr": "r U R' U R U双 r'",
				"zostr": "双上 勾 下 勾 上 勾再 双下",
				"zopstr": "双上 回再 下 回 上 回 双下",
				"yostr": "2R U 'R U R UA 2'R",
				"yopstr": "2R 'UA 'R 'U R 'U 2'R"
			},
			{
				"id": 8,
				"name": "Nb",
				"rotate": 180,
				"sostr": "r' U' R U' R' U双 r",
				"zostr": "双下 回 上 回 下 勾再 双上",
				"zopstr": "双下 回再 上 勾 下 勾 双上",
				"yostr": "2'R 'U R 'U 'R UA 2R",
				"yopstr": "2'R 'UA R U 'R U 2R"
			},
			{
				"id": 5,
				"name": "Oa",
				"rotate": 0,
				"sostr": "r' U双 R U R' U r",
				"zostr": "双下 勾再 上 勾 下 勾 双上",
				"zopstr": "双下 回 上 回 下 回再 双上",
				"yostr": "2'R UA R U 'R U 2R",
				"yopstr": "2'R 'U R 'U 'R 'UA 2R"
			},
			{
				"id": 6,
				"name": "Ob",
				"rotate": 0,
				"sostr": "r U双 R' U' R U' r'",
				"zostr": "双上 勾再 下 回 上 回 双下",
				"zopstr": "双上 勾 下 勾 上 回再 双下",
				"yostr": "2R UA 'R 'U R 'U 2'R",
				"yopstr": "2R U 'R U R 'UA 2'R"
			},
			{
				"id": 44,
				"name": "Pa",
				"rotate": 0,
				"sostr": "f R U R' U' f'",
				"zostr": "双压 上 勾 下 回 双提",
				"zopstr": "双压 勾 上 回 下 双提",
				"yostr": "2F R U 'R 'U 2'F",
				"yopstr": "2F U R 'U 'R 2'F"
			},
			{
				"id": 43,
				"name": "Pb",
				"rotate": 90,
				"sostr": "R' U' F' U F R",
				"zostr": "下 回 提 勾 压 上",
				"zopstr": "下 提 回 压 勾 上",
				"yostr": "'R 'U 'F U F R",
				"yopstr": "'R 'F 'U F U R"
			},
			{
				"id": 22,
				"name": "Pi",
				"rotate": 0,
				"sostr": "R U双 R双 U' R双 U' R双 U双 R",
				"zostr": "上 勾再 上再 回 上再 回 上再 勾再 上",
				"zopstr": "下 回再 下再 勾 下再 勾 下再 回再 下",
				"yostr": "R UA RA 'U RA 'U RA UA R",
				"yopstr": "'R 'UA 'RA U 'RA U 'RA 'UA 'R"
			},
			{
				"id": 32,
				"name": "Qa",
				"rotate": 0,
				"sostr": "S R U R' U' R' F R f'",
				"zostr": "正 上 勾 下 回 下 压 上 双提",
				"zopstr": "双压 下 提 上 勾 上 回 下 歪",
				"yostr": "S R U 'R 'U 'R F R 2'F",
				"yopstr": "2F 'R 'F R U R 'U 'R 'S"
			},
			{
				"id": 31,
				"name": "Qb",
				"rotate": 0,
				"sostr": "R' U' F U R U' R' F' R",
				"zostr": "下 回 压 勾 上 回 下 提 上",
				"zopstr": "下 压 上 勾 下 回 提 勾 上",
				"yostr": "'R 'U F U R 'U 'R 'F R",
				"yopstr": "'R F R U 'R 'U 'F U R"
			},
			{
				"id": 49,
				"name": "Ra",
				"rotate": 180,
				"sostr": "r U' r双 U r双 U r双 U' r",
				"zostr": "双上回 双上再 勾 双上再 勾 双上再回 双上",
				"zopstr": "双下 勾 双下再 回 双下再 回 双下再 勾 双下",
				"yostr": "2R 'U 2RA U 2RA U 2RA 'U 2R",
				"yopstr": "2'R U 2'RA 'U 2'RA 'U 2'RA U 2'R"
			},
			{
				"id": 50,
				"name": "Rb",
				"rotate": 0,
				"sostr": "r' U r双 U' r双 U' r双 U r'",
				"zostr": "双下 勾 双上再 回 双上再 回 双上再 勾 双下",
				"zopstr": "双上 回 双下再 勾 双下再 勾 双下再 回 双上",
				"yostr": "2'R U 2RA 'U 2RA 'U 2RA U 2'R",
				"yopstr": "2R 'U 2'RA U 2'RA U 2'RA 'U 2R"
			},
			{
				"id": 27,
				"name": "Sa",
				"rotate": 0,
				"sostr": "R U R' U R U双 R'",
				"zostr": "上 勾 下 勾 上 勾再 下",
				"zopstr": "上 回再 下 回 上 回 下",
				"yostr": "R U 'R U R UA 'R",
				"yopstr": "R 'UA 'R 'U R 'U 'R"
			},
			{
				"id": 26,
				"name": "Sb",
				"rotate": 90,
				"sostr": "R U双 R' U' R U' R'",
				"zostr": "上 勾再 下 回 上 回 下",
				"zopstr": "上 勾 下 勾 上 回再 下",
				"yostr": "R UA 'R 'U R 'U 'R",
				"yopstr": "R U 'R U R 'UA 'R"
			},
			{
				"id": 24,
				"name": "T",
				"rotate": 0,
				"sostr": "r U R' U' r' F R F'",
				"zostr": "双上 勾 下 回 双下 压 上 提",
				"zopstr": "压 下 提 双上 勾 上 回 双下",
				"yostr": "2R U 'R 'U 2'R F R 'F",
				"yopstr": "F 'R 'F 2R U R 'U 2'R"
			},
			{
				"id": 45,
				"name": "Ta",
				"rotate": 0,
				"sostr": "F R U R' U' F'",
				"zostr": "压 上 勾 下 回 提",
				"zopstr": "压 勾 上 回 下 提",
				"yostr": "F R U 'R 'U 'F",
				"yopstr": "F U R 'U 'R 'F"
			},
			{
				"id": 33,
				"name": "Tb",
				"rotate": 0,
				"sostr": "R U R' U' R' F R F'",
				"zostr": "上 勾 下 回 下 压 上 提",
				"zopstr": "压 下 提 上 勾 上 回 下",
				"yostr": "R U 'R 'U 'R F R 'F",
				"yopstr": "F 'R 'F R U R 'U 'R"
			},
			{
				"id": 23,
				"name": "U",
				"rotate": 0,
				"sostr": "R双 D R' U双 R D' R' U双 R'",
				"zostr": "上再 拨 下 勾再 上 旋 下 勾再 下",
				"zopstr": "上 回再 上 拨 下 回再 上 旋 下再",
				"yostr": "RA D 'R UA R 'D 'R UA 'R",
				"yopstr": "R 'UA R D 'R 'UA R 'D 'RA"
			},
			{
				"id": 48,
				"name": "Va",
				"rotate": 0,
				"sostr": "F R U R' U' R U R' U' F'",
				"zostr": "压 上 勾 下 回 上 勾 下 回 提",
				"zopstr": "压 勾 上 回 下 勾 上 回 下 提",
				"yostr": "F R U 'R 'U R U 'R 'U 'F",
				"yopstr": "F U R 'U 'R U R 'U 'R 'F"
			},
			{
				"id": 47,
				"name": "Vb",
				"rotate": 0,
				"sostr": "R' U' R' F R F' R' F R F' U R",
				"zostr": "下 回 下 压 上 提 下 压 上 提 勾 上",
				"zopstr": "下 回 压 下 提 上 压 下 提 上 勾 上",
				"yostr": "'R 'U 'R F R 'F 'R F R 'F U R",
				"yopstr": "'R 'U F 'R 'F R F 'R 'F R U R"
			},
			{
				"id": 38,
				"name": "Wa",
				"rotate": 0,
				"sostr": "R U R' U R U' R' U' R' F R F'",
				"zostr": "上 勾 下 勾 上 回 下 回 下 压 上 提",
				"zopstr": "压 下 提 上 勾 上 勾 下 回 上 回 下",
				"yostr": "R U 'R U R 'U 'R 'U 'R F R 'F",
				"yopstr": "F 'R 'F R U R U 'R 'U R 'U 'R"
			},
			{
				"id": 36,
				"name": "Wb",
				"rotate": 0,
				"sostr": "R' U' R U' R' U R U R y R' F' R",
				"zostr": "下 回 上 回 下 勾 上 勾 上 转 下 提 上",
				"zopstr": "下 压 上 翻 下 回 下 回 上 勾 下 勾 上",
				"yostr": "'R 'U R 'U 'R U R U R y 'R 'F R",
				"yopstr": "'R F R 'y 'R 'U 'R 'U R U 'R U R"
			},
			{
				"id": 20,
				"name": "X",
				"rotate": 0,
				"sostr": "M U R U R' U' M双 U R U' r'",
				"zostr": "竖 勾 上 勾 下 回 竖再 勾 上 回 双下",
				"zopstr": "双上 勾 下 回 直再 勾 上 回 下 回 直",
				"yostr": "M U R U 'R 'U MA U R 'U 2'R",
				"yopstr": "2R U 'R 'U 'MA U R 'U 'R 'U 'M"
			},
			{
				"id": 10,
				"name": "Ya",
				"rotate": 0,
				"sostr": "R U R' U R' F R F' R U双 R'",
				"zostr": "上 勾 下 勾 下 压 上 提 上 勾再 下",
				"zopstr": "上 回再 下 压 下 提 上 回 上 回 下",
				"yostr": "R U 'R U 'R F R 'F R UA 'R",
				"yopstr": "R 'UA 'R F 'R 'F R 'U R 'U 'R"
			},
			{
				"id": 9,
				"name": "Yb",
				"rotate": 90,
				"sostr": "R U R' U' R' F R双 U R' U' F'",
				"zostr": "上 勾 下 回 下 压 上再 勾 下 回 提",
				"zopstr": "压 勾 上 回 下再 提 上 勾 上 回 下",
				"yostr": "R U 'R 'U 'R F RA U 'R 'U 'F",
				"yopstr": "F U R 'U 'RA 'F R U R 'U 'R"
			},
			{
				"id": 40,
				"name": "Za",
				"rotate": 90,
				"sostr": "R' F R U R' U' F' U R",
				"zostr": "下 压 上 勾 下 回 提 勾 上",
				"zopstr": "下 回 压 勾 上 回 下 提 上",
				"yostr": "'R F R U 'R 'U 'F U R",
				"yopstr": "'R 'U F U R 'U 'R 'F R"
			},
			{
				"id": 39,
				"name": "Zb",
				"rotate": 270,
				"sostr": "R U R' F' U' F U R U双 R'",
				"zostr": "上 勾 下 提 回 压 勾 上 勾再 下",
				"zopstr": "上 回再 下 回 提 勾 压 上 回 下",
				"yostr": "R U 'R 'F 'U F U R UA 'R",
				"yopstr": "R 'UA 'R 'U 'F U F R 'U 'R"
			}
			],
			"pll": [{
				"id": 1,
				"name": "Aa",
				"rotate": 0,
				"sostr": "x R' U R' D双 R U' R' D双 R双 x'",
				"zostr": "推 下 勾 下 拨再 上 回 下 拨再 上再 拉",
				"zopstr": "推 下再 旋再 上 勾 下 旋再 上 回 上 拉",
				"yostr": "x 'R U 'R DA R 'U 'R DA RA 'x",
				"yopstr": "x 'RA 'DA R U 'R 'DA R 'U R 'x"
			},
			{
				"id": 2,
				"name": "Ab",
				"rotate": 0,
				"sostr": "x R双 D双 R U R' D双 R U' R x'",
				"zostr": "推 上再 拨再 上 勾 下 拨再 上 回 上 拉",
				"zopstr": "推 下 勾 下 旋再 上 回 下 旋再 下再 拉",
				"yostr": "x RA DA R U 'R DA R 'U R 'x",
				"yopstr": "x 'R U 'R 'DA R 'U 'R 'DA 'RA 'x"
			},
			{
				"id": 3,
				"name": "E",
				"rotate": 270,
				"sostr": "x' R U' R' D R U R' D' R U R' D R U' R' D' x",
				"zostr": "拉 上 回 下 拨 上 勾 下 旋 上 勾 下 拨 上 回 下 旋 推",
				"zopstr": "拉 拨 上 勾 下 旋 上 回 下 拨 上 回 下 旋 上 勾 下 推",
				"yostr": "'x R 'U 'R D R U 'R 'D R U 'R D R 'U 'R 'D x",
				"yopstr": "'x D R U 'R 'D R 'U 'R D R 'U 'R 'D R U 'R x"
			},
			{
				"id": 4,
				"name": "F",
				"rotate": 90,
				"sostr": "R' U' F' R U R' U' R' F R双 U' R' U' R U R' U R",
				"zostr": "下 回 提 上 勾 下 回 下 压 上再 回 下 回 上 勾 下 勾 上",
				"zopstr": "下 回 上 回 下 勾 上 勾 下再 提 上 勾 上 回 下 压 勾 上",
				"yostr": "'R 'U 'F R U 'R 'U 'R F RA 'U 'R 'U R U 'R U R",
				"yopstr": "'R 'U R 'U 'R U R U 'RA 'F R U R 'U 'R F U R"
			},
			{
				"id": 5,
				"name": "Ga",
				"rotate": 0,
				"sostr": "R双 u R' U R' U' R u' R双 y' R' U R",
				"zostr": "上再 双勾 下勾 下 回 上 双回 上再 翻 下 勾 上",
				"zopstr": "下 回 上 转 下再 双勾 下 勾 上 回 上 双回 下再",
				"yostr": "RA 2U 'R U 'R 'U R 2'U RA 'y 'R U R",
				"yopstr": "'R 'U R y 'RA 2U 'R U R 'U R 2'U 'RA"
			},
			{
				"id": 6,
				"name": "Gb",
				"rotate": 0,
				"sostr": "R' U' R y R双 u R' U R U' R u' R双",
				"zostr": "下 回 上 转 上再 双勾 下 勾 上 回 上 双回 上再",
				"zopstr": "下再 双勾 下 勾 下 回 上 双回 下再 翻 下 勾 上",
				"yostr": "'R 'U R y RA 2U 'R U R 'U R 2'U RA",
				"yopstr": "'RA 2U 'R U 'R 'U R 2'U 'RA 'y 'R U R"
			},
			{
				"id": 7,
				"name": "Gc",
				"rotate": 0,
				"sostr": "R双 u' R U' R U R' u R双 y R U' R'",
				"zostr": "上再 双回 上回 上 勾 下 双勾 上再 转 上 回 下",
				"zopstr": "上 勾 下 翻 下再 双回 上 回 下 勾 下 双勾 下再",
				"yostr": "RA 2'U R 'U R U 'R 2U RA y R 'U 'R",
				"yopstr": "R U 'R 'y 'RA 2'U R 'U 'R U 'R 2U 'RA"
			},
			{
				"id": 8,
				"name": "Gd",
				"rotate": 0,
				"sostr": "R U R' U' D R双 U' R U' R' U R' U R双 D'",
				"zostr": "上 勾 下 回 拨 上再 回 上 回 下 勾 下 勾 上再 旋",
				"zopstr": "拨 下再 回 上 回 上 勾 下 勾 下再 旋 勾 上 回 下",
				"yostr": "R U 'R 'U D RA 'U R 'U 'R U 'R U RA 'D",
				"yopstr": "D 'RA 'U R 'U R U 'R U 'RA 'D U R 'U 'R"
			},
			{
				"id": 9,
				"name": "H",
				"rotate": 0,
				"sostr": "M双 U M双 U双 M双 U M双",
				"zostr": "竖再 勾 竖再 勾再 竖再 勾 竖再",
				"zopstr": "直再 回 直再 回再 直再 回 直再",
				"yostr": "MA U MA UA MA U MA",
				"yopstr": "'MA 'U 'MA 'UA 'MA 'U 'MA"
			},
			{
				"id": 10,
				"name": "Ja",
				"rotate": 90,
				"sostr": "R' U L' U双 R U' R' U双 R L",
				"zostr": "下 勾 顶 勾再 上 回 下 勾再 上 底",
				"zopstr": "顶 下 回再 上 勾 下 回再 底 回 上",
				"yostr": "'R U 'L UA R 'U 'R UA R L",
				"yopstr": "'L 'R 'UA R U 'R 'UA L 'U R"
			},
			{
				"id": 11,
				"name": "Jb",
				"rotate": 0,
				"sostr": "R U R' F' R U R' U' R' F R双 U' R'",
				"zostr": "上 勾 下 提 上 勾 下 回 下 压 上再 回 下",
				"zopstr": "上 勾 下再 提 上 勾 上 回 下 压 上 回 下",
				"yostr": "R U 'R 'F R U 'R 'U 'R F RA 'U 'R",
				"yopstr": "R U 'RA 'F R U R 'U 'R F R 'U 'R"
			},
			{
				"id": 12,
				"name": "Na",
				"rotate": 0,
				"sostr": "R U R' U R U R' F' R U R' U' R' F R双 U' R' U双 R U' R'",
				"zostr": "上 勾 下 勾 上 勾 下 提 上 勾 下 回 下 压 上再 回 下 勾再 上 回 下",
				"zopstr": "上 勾 下 回再 上 勾 下再 提 上 勾 上 回 下 压 上 回 下 回 上 回 下",
				"yostr": "R U 'R U R U 'R 'F R U 'R 'U 'R F RA 'U 'R UA R 'U 'R",
				"yopstr": "R U 'R 'UA R U 'RA 'F R U R 'U 'R F R 'U 'R 'U R 'U 'R"
			},
			{
				"id": 13,
				"name": "Nb",
				"rotate": 0,
				"sostr": "R' U R U' R' F' U' F R U R' F R' F' R U' R",
				"zostr": "下 勾 上 回 下 提 回 压 上 勾 下 压 下 提 上 回 上",
				"zopstr": "下 勾 下 压 上 提 上 回 下 提 勾 压 上 勾 下 回 上",
				"yostr": "'R U R 'U 'R 'F 'U F R U 'R F 'R 'F R 'U R",
				"yopstr": "'R U 'R F R 'F R 'U 'R 'F U F R U 'R 'U R"
			},
			{
				"id": 14,
				"name": "Ra",
				"rotate": 90,
				"sostr": "R U R' F' R U双 R' U双 R' F R U R U双 R'",
				"zostr": "上 勾 下 提 上 勾再 下 勾再 下 压 上 勾 上 勾再 下",
				"zopstr": "上 回再 下 回 下 提 上 回再 上 回再 下 压 上 回 下",
				"yostr": "R U 'R 'F R UA 'R UA 'R F R U R UA 'R",
				"yopstr": "R 'UA 'R 'U 'R 'F R 'UA R 'UA 'R F R 'U 'R"
			},
			{
				"id": 15,
				"name": "Rb",
				"rotate": 0,
				"sostr": "R' U双 R U双 R' F R U R' U' R' F' R双",
				"zostr": "下 勾再 上 勾再 下 压 上 勾 下 回 下 提 上再",
				"zopstr": "下再 压 上 勾 上 回 下 提 上 回再 下 回再 上",
				"yostr": "'R UA R UA 'R F R U 'R 'U 'R 'F RA",
				"yopstr": "'RA F R U R 'U 'R 'F R 'UA 'R 'UA R"
			},
			{
				"id": 16,
				"name": "T",
				"rotate": 0,
				"sostr": "R U R' U' R' F R双 U' R' U' R U R' F'",
				"zostr": "上 勾 下 回 下 压 上再 回 下 回 上 勾 下 提",
				"zopstr": "压 上 回 下 勾 上 勾 下再 提 上 勾 上 回 下",
				"yostr": "R U 'R 'U 'R F RA 'U 'R 'U R U 'R 'F",
				"yopstr": "F R 'U 'R U R U 'RA 'F R U R 'U 'R"
			},
			{
				"id": 17,
				"name": "Ua",
				"rotate": 180,
				"sostr": "R U' R U R U R U' R' U' R双",
				"zostr": "上 回 上 勾 上 勾 上 回 下 回 上再",
				"zopstr": "下再 勾 上 勾 下 回 下 回 下 勾 下",
				"yostr": "R 'U R U R U R 'U 'R 'U RA",
				"yopstr": "'RA U R U 'R 'U 'R 'U 'R U 'R"
			},
			{
				"id": 18,
				"name": "Ub",
				"rotate": 180,
				"sostr": "R双 U R U R' U' R' U' R' U R'",
				"zostr": "上再 勾 上 勾 下 回 下 回 下 勾 下",
				"zopstr": "上 回 上 勾 上 勾 上 回 下 回 下再",
				"yostr": "RA U R U 'R 'U 'R 'U 'R U 'R",
				"yopstr": "R 'U R U R U R 'U 'R 'U 'RA"
			},
			{
				"id": 19,
				"name": "V",
				"rotate": 0,
				"sostr": "R' U R' d' R' F' R双 U' R' U R' F R F",
				"zostr": "下 勾 下 双旋 下 提 上再 回 下 勾 下 压 上 压",
				"zopstr": "提 下 提 上 回 上 勾 下再 压 上 双拨 上 回 上",
				"yostr": "'R U 'R 2'D 'R 'F RA 'U 'R U 'R F R F",
				"yopstr": "'F 'R 'F R 'U R U 'RA F R 2D R 'U R"
			},
			{
				"id": 20,
				"name": "Y",
				"rotate": 0,
				"sostr": "F R U' R' U' R U R' F' R U R' U' R' F R F'",
				"zostr": "压 上 回 下 回 上 勾 下 提 上 勾 下 回 下 压 上 提",
				"zopstr": "压 下 提 上 勾 上 回 下 压 上 回 下 勾 上 勾 下 提",
				"yostr": "F R 'U 'R 'U R U 'R 'F R U 'R 'U 'R F R 'F",
				"yopstr": "F 'R 'F R U R 'U 'R F R 'U 'R U R U 'R 'F"
			},
			{
				"id": 21,
				"name": "Z",
				"rotate": 0,
				"sostr": "M双 U M双 U M' U双 M双 U双 M'",
				"zostr": "竖再 勾 竖再 勾 直 勾再 竖再 勾再 直",
				"zopstr": "竖 回再 直再 回再 竖 回 直再 回 直再",
				"yostr": "MA U MA U 'M UA MA UA 'M",
				"yopstr": "M 'UA 'MA 'UA M 'U 'MA 'U 'MA"
			}
			]
		}))
		var f2ltable = [[
			{ indexid: -1 },
			{ indexid: 5 },
			{ indexid: 11 },
			{ indexid: 17 },
			{ indexid: 23 },
			{ indexid: 29 },
			{ indexid: 35 }],
		[{ indexid: 0 },
		{ indexid: 6 },
		{ indexid: 12 },
		{ indexid: 18 },
		{ indexid: 24 },
		{ indexid: 30 },
		{ indexid: 36 }],
		[{ indexid: 1 },
		{ indexid: 7 },
		{ indexid: 13 },
		{ indexid: 19 },
		{ indexid: 25 },
		{ indexid: 31 },
		{ indexid: 37 }],
		[{ indexid: 2 },
		{ indexid: 8 },
		{ indexid: 14 },
		{ indexid: 20 },
		{ indexid: 26 },
		{ indexid: 32 },
		{ indexid: 38 }],
		[{ indexid: 3 },
		{ indexid: 9 },
		{ indexid: 15 },
		{ indexid: 21 },
		{ indexid: 27 },
		{ indexid: 33 },
		{ indexid: 39 }],
		[{ indexid: 4 },
		{ indexid: 10 },
		{ indexid: 16 },
		{ indexid: 22 },
		{ indexid: 28 },
		{ indexid: 34 },
		{ indexid: 40 }]]
		var op = [
		[{
			indexid: -1,
			indextype: "oll", isname: true
		},
		{
			indexid: 7,
			indextype: "oll", isname: false
		},
		{
			indexid: 15,
			indextype: "oll", isname: false
		},
		{
			indexid: 23,
			indextype: "oll", isname: false
		},
		{
			indexid: 31,
			indextype: "oll", isname: false
		},
		{
			indexid: 39,
			indextype: "oll", isname: false
		},
		{
			indexid: 47,
			indextype: "oll", isname: false
		},
		{
			indexid: 55,
			indextype: "oll", isname: false
		},
		{
			indexid: 5,
			indextype: "pll", isname: false
		},
		{
			indexid: 13,
			indextype: "pll", isname: false
		},
		{
			indexid: 21,
			indextype: "pll", isname: false
		}],
		[{
			indexid: 0,
			indextype: "oll", isname: false
		},
		{
			indexid: 8,
			indextype: "oll", isname: false
		},
		{
			indexid: 16,
			indextype: "oll", isname: false
		},
		{
			indexid: 24,
			indextype: "oll", isname: false
		},
		{
			indexid: 32,
			indextype: "oll", isname: false
		},
		{
			indexid: 40,
			indextype: "oll", isname: false
		},
		{
			indexid: 48,
			indextype: "oll", isname: false
		},
		{
			indexid: 56,
			indextype: "oll", isname: false
		},
		{
			indexid: 6,
			indextype: "pll", isname: false
		},
		{
			indexid: 14,
			indextype: "pll", isname: false
		}],
		[{
			indexid: 1,
			indextype: "oll", isname: false
		},
		{
			indexid: 9,
			indextype: "oll", isname: false
		},
		{
			indexid: 17,
			indextype: "oll", isname: false
		},
		{
			indexid: 25,
			indextype: "oll", isname: false
		},
		{
			indexid: 33,
			indextype: "oll", isname: false
		},
		{
			indexid: 41,
			indextype: "oll", isname: false
		},
		{
			indexid: 49,
			indextype: "oll", isname: false
		},
		{
			indexid: -1,
			indextype: "pll", isname: true
		},
		{
			indexid: 7,
			indextype: "pll", isname: false
		},
		{
			indexid: 15,
			indextype: "pll", isname: false
		}],
		[{
			indexid: 2,
			indextype: "oll", isname: false
		},
		{
			indexid: 10,
			indextype: "oll", isname: false
		},
		{
			indexid: 18,
			indextype: "oll", isname: false
		},
		{
			indexid: 26,
			indextype: "oll", isname: false
		},
		{
			indexid: 34,
			indextype: "oll", isname: false
		},
		{
			indexid: 42,
			indextype: "oll", isname: false
		},
		{
			indexid: 50,
			indextype: "oll", isname: false
		},
		{
			indexid: 0,
			indextype: "pll", isname: false
		},
		{
			indexid: 8,
			indextype: "pll", isname: false
		},
		{
			indexid: 16,
			indextype: "pll", isname: false
		}],
		[{
			indexid: 3,
			indextype: "oll", isname: false
		},
		{
			indexid: 11,
			indextype: "oll", isname: false
		},
		{
			indexid: 19,
			indextype: "oll", isname: false
		},
		{
			indexid: 27,
			indextype: "oll", isname: false
		},
		{
			indexid: 35,
			indextype: "oll", isname: false
		},
		{
			indexid: 43,
			indextype: "oll", isname: false
		},
		{
			indexid: 51,
			indextype: "oll", isname: false
		},
		{
			indexid: 1,
			indextype: "pll", isname: false
		},
		{
			indexid: 9,
			indextype: "pll", isname: false
		},
		{
			indexid: 17,
			indextype: "pll", isname: false
		}],
		[{
			indexid: 4,
			indextype: "oll", isname: false
		},
		{
			indexid: 12,
			indextype: "oll", isname: false
		},
		{
			indexid: 20,
			indextype: "oll", isname: false
		},
		{
			indexid: 28,
			indextype: "oll", isname: false
		},
		{
			indexid: 36,
			indextype: "oll", isname: false
		},
		{
			indexid: 44,
			indextype: "oll", isname: false
		},
		{
			indexid: 52,
			indextype: "oll", isname: false
		},
		{
			indexid: 2,
			indextype: "pll", isname: false
		},
		{
			indexid: 10,
			indextype: "pll", isname: false
		},
		{
			indexid: 18,
			indextype: "pll", isname: false
		}],
		[{
			indexid: 5,
			indextype: "oll", isname: false
		},
		{
			indexid: 13,
			indextype: "oll", isname: false
		},
		{
			indexid: 21,
			indextype: "oll", isname: false
		},
		{
			indexid: 29,
			indextype: "oll", isname: false
		},
		{
			indexid: 37,
			indextype: "oll", isname: false
		},
		{
			indexid: 45,
			indextype: "oll", isname: false
		},
		{
			indexid: 53,
			indextype: "oll", isname: false
		},
		{
			indexid: 3,
			indextype: "pll", isname: false
		},
		{
			indexid: 11,
			indextype: "pll", isname: false
		},
		{
			indexid: 19,
			indextype: "pll", isname: false
		}],
		[{
			indexid: 6,
			indextype: "oll", isname: false
		},
		{
			indexid: 14,
			indextype: "oll", isname: false
		},
		{
			indexid: 22,
			indextype: "oll", isname: false
		},
		{
			indexid: 30,
			indextype: "oll", isname: false
		},
		{
			indexid: 38,
			indextype: "oll", isname: false
		},
		{
			indexid: 46,
			indextype: "oll", isname: false
		},
		{
			indexid: 54,
			indextype: "oll", isname: false
		},
		{
			indexid: 4,
			indextype: "pll", isname: false
		},
		{
			indexid: 12,
			indextype: "pll", isname: false
		},
		{
			indexid: 20,
			indextype: "pll", isname: false
		}]]
		var showtype = 0
		var styletype = 2
		var sun = ["压", "提", "上", "下", "勾", "回", "左", "右", "底", "顶", "拨", "旋", "双压", "双提", "双上", "双下", "双勾", "双回", "双左", "双右", "双底", "双顶", "双拨", "双旋", "横", "平", "竖", "直", "正", "歪", "推", "拉", "转", "翻", "顺", "逆"]
		var xsun = ["F", "'F", "R", "'R", "U", "'U", "B", "'B", "L", "'L", "D", "'D", "2F", "2'F", "2R", "2'R", "2U", "2'U", "2B", "2'B", "2L", "2'L", "2D", "2'D", "E", "'E", "M", "'M", "S", "'S", "x", "'x", "y", "'y", "z", "'z"]
		var filename = ""
		return {
			f2ltable,
			cfopData,
			op,
			showtype,
			styletype,
			sun,
			xsun,
			filename
		}
	},
	created() {
		this.getData()
	},
	methods: {
		getf2lImgUrl(prefix) {
			return require(`@/assets/cfop/f2l${prefix}.png`);
		},
		getOPLLImgUrl(prefix, name, type) {
			if (this.styletype == 0) {
				return require(`@/assets/cfop/${type}${prefix}.png`);
			}
			if (this.styletype == 1) {
				if (type == "oll") {
					return require(`@/assets/cfop/${type.toUpperCase()}${prefix}.svg`);
				}
				if (type == "pll") {
					return require(`@/assets/cfop/${type}${prefix}.svg`);
				}
			}
			if (this.styletype == 2) {
				if (type == "oll") {
					return require(`@/assets/cfop/${type.toUpperCase()}${prefix}.svg`);
				}
				if (type == "pll") {
					return require(`@/assets/cfop/${name}.png`);
				}
			}
		},
		getImageClass(rotate) {
			return "imgheight rotate" + rotate
		},
		getSignImgUrl(name) {
			return require(`@/assets/xcube3/${name}.png`);
		},
		async getData() {
			const urldata = window.location.href.split("?data=")
			console.log(urldata)
			if (urldata.length == 2 && urldata[1] != "") {
				const output = atob(urldata[1])
				const jobj = JSON.parse(output)
				if (jobj.id != undefined) {
					this.filename = jobj.id
				}
				if (jobj.show_type != undefined) {
					this.showtype = jobj.show_type
				}
				if (jobj.style_type != undefined) {
					this.styletype = jobj.style_type
				}
				try {
					const resp = await axios.get("https://2mf8.cn:8300/cfop/" + this.filename)
					const { data } = resp
					const dobj = JSON.parse(JSON.stringify(data))
					this.cfopData = dobj.data
				} catch (err) {
					console.log(err);
				}
			}
		}
	}
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style>
@font-face {
	font-family: "sun";
	src: url("../assets/sun.woff2") format("truetype");
	/* chrome、firefox、opera、Safari, Android, iOS 4.2+ */
	font-style: normal;
	font-weight: normal;
}

@font-face {
	font-family: "ss";
	src: url("../assets/ss.ttf") format("truetype");
	/* chrome、firefox、opera、Safari, Android, iOS 4.2+ */
	font-style: normal;
	font-weight: normal;
}

body {
	margin: 0 auto;
}

.s {
	font-family: "ss";
	font-weight: 900;
	font-size: 1.06em;
}

.table {
	width: 2900px;
}

.ctable {
	width: 100%;
}

.imgheight {
	height: 80px;
}

.divcfop {
	padding: 5px;
	border-radius: 5px;
	width: 285px;
	height: 90px;
}

.left {
	text-align: left;
}

.cfiptdleft {
	width: 25px;
	height: 90px;
}

.atd {
	border: 1px solid black;
	border-radius: 5px;
	height: 90px;
	width: 80px;
}

.btd {
	border: 1px solid black;
	border-radius: 5px;
	height: 90px;
	width: 289px;
}

.ctd {
	border: 1px solid black;
	border-radius: 5px;
	height: 90px;
	width: 867px;
}

.dtd {
	border: 1px solid black;
	border-radius: 5px;
}

.rotate0 {
	transform: rotate(0deg);
}

.rotate270 {
	transform: rotate(-90deg);
}

.rotate90 {
	transform: rotate(90deg);
}

.rotate180 {
	transform: rotate(180deg);
}

.divleft {
	float: left;
}

.ts {
	font-family: "ss";
	font-weight: 900;
}
</style>