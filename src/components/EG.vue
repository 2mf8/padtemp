<template>
	<table v-if="showtype == 0" class="table">
		<tbody>
			<tr v-for="(item, index) in f2ltable" v-bind:key="index">
				<td class="ctd" v-if="index == 0" colspan="3" rowspan="5">
					<table class="ctable">
						<tbody>
							<tr>
								<td colspan="10">
									<h2 class="ts">{{ cfopData.title }}EG孙氏中标合作版</h2>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[0])"><br><span
										class="s">{{ sun[0] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[1])"><br><span
										class="s">{{ sun[1] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[2])"><br><span
										class="s">{{ sun[2] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[3])"><br><span
										class="s">{{ sun[3] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[4])"><br><span
										class="s">{{ sun[4] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[5])"><br><span
										class="s">{{ sun[5] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[6])"><br><span
										class="s">{{ sun[6] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[7])"><br><span
										class="s">{{ sun[7] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[8])"><br><span
										class="s">{{ sun[8] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[9])"><br><span
										class="s">{{ sun[9] }}</span>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[10])"><br><span
										class="s">{{ sun[10] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[11])"><br><span
										class="s">{{ sun[11] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[12])"><br><span
										class="s">{{ sun[12] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[13])"><br><span
										class="s">{{ sun[13] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[14])"><br><span
										class="s">{{ sun[14] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[15])"><br><span
										class="s">{{ sun[15] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[16])"><br><span
										class="s">{{ sun[16] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[17])"><br><span
										class="s">{{ sun[17] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[18])"><br><span
										class="s">{{ sun[18] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[19])"><br><span
										class="s">{{ sun[19] }}</span>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[20])"><br><span
										class="s">{{ sun[20] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[21])"><br><span
										class="s">{{ sun[21] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[22])"><br><span
										class="s">{{ sun[22] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[23])"><br><span
										class="s">{{ sun[23] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[24])"><br><span
										class="s">{{ sun[24] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[25])"><br><span
										class="s">{{ sun[25] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[26])"><br><span
										class="s">{{ sun[26] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[27])"><br><span
										class="s">{{ sun[27] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[28])"><br><span
										class="s">{{ sun[28] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[29])"><br><span
										class="s">{{ sun[29] }}</span>
								</td>
							</tr>
							<tr>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[30])"><br><span
										class="s">{{ sun[30] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[31])"><br><span
										class="s">{{ sun[31] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[32])"><br><span
										class="s">{{ sun[32] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[33])"><br><span
										class="s">{{ sun[33] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[34])"><br><span
										class="s">{{ sun[34] }}</span>
								</td>
								<td class="dtd"><img class="imgheight" :src="getSignImgUrl(xsun[35])"><br><span
										class="s">{{ sun[35] }}</span>
								</td>
								<td class="dtd s" colspan="4">
									<tr>
										<td><img class="imglogo" src="../assets/image.jpg" alt=""></td>
										<td class="l">黄小姐的魔方店QQ群<br/>
										481097523&emsp;176211061<br/>
										138080634&emsp;772368546<br/>
										696890368&emsp;985908325
										</td>
									</tr>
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
										{{ item[0].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[0].indexid]['name']
										}}
									</td>
									<td>
										<img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[0].indexid]['id'])">
									</td>
									<td class="left s">{{ cfopData['f2l'][item[0].indexid]["algs"][item[0].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="atd s" v-if="item[0].indexid == -1">
					<font size="7">CLL</font>&emsp;底层已还原
				</td>
				<td class="atd">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ item[1].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[1].indexid]['name']
										}}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[1].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[1].indexid]["algs"][item[1].algid] }}
									</td>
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
										{{ item[2].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[2].indexid]['name']
										}}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[2].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[2].indexid]["algs"][item[2].algid] }}
									</td>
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
										{{ item[3].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[3].indexid]['name']
										}}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[3].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[3].indexid]["algs"][item[3].algid] }}
									</td>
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
										{{ item[4].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[4].indexid]['name']
										}}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[4].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[4].indexid]["algs"][item[4].algid] }}
									</td>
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
										{{ item[5].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[5].indexid]['name']
										}}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[5].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[5].indexid]["algs"][item[5].algid] }}
									</td>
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
										{{ item[6].indexid + 1 }}<br /><br />{{ cfopData['f2l'][item[6].indexid]['name']
										}}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData['f2l'][item[6].indexid]['id'])"></td>
									<td class="left s">{{ cfopData['f2l'][item[6].indexid]["algs"][item[6].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
			</tr>
			<tr v-for="(item, index) in op" v-bind:key="index">
				<td class="btd s bblue" v-if="item[0].isname">
					<font size="7">EG1</font>&emsp;底面加底一对后棱
				</td>
				<td :class="getClass(item[0].indexid + 1)" v-if="!item[0].isname">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[0].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[0].indextype][item[0].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[0].indextype][item[0].indexid]['id'])">
									</td>
									<td class="left s">{{
										cfopData[item[0].indextype][item[0].indexid]["algs"][item[0].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>

				<td class="btd s l" v-if="item[1].isname" colspan="2">
					EG：复原底面一层后一条公式完成二阶魔方复原<br/>
					CLL(EG0)：二阶魔方底层已还原<br/>
					EG1：二阶魔方底层底下一面已还原，侧面有一条棱已还原(放后面)<br/>
					EG2：二阶魔方底层仅底下一面还原
				</td>
				<td :class="getClass(item[1].indexid + 1)" v-if="!item[1].isname">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[1].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[1].indextype][item[1].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[1].indextype][item[1].indexid]['id'])">
									</td>
									<td class="left s">{{
										cfopData[item[1].indextype][item[1].indexid]["algs"][item[1].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td :class="getClass(item[2].indexid + 1)" v-if="!item[2].isname">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[2].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[2].indextype][item[2].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[2].indextype][item[2].indexid]['id'])">
									</td>
									<td class="left s">{{
										cfopData[item[2].indextype][item[2].indexid]["algs"][item[2].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td :class="getClass(item[3].indexid + 1)">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[3].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[3].indextype][item[3].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[3].indextype][item[3].indexid]['id'])">
									</td>
									<td class="left s">{{
										cfopData[item[3].indextype][item[3].indexid]["algs"][item[3].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td :class="getClass(item[4].indexid + 1)">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[4].indexid + 1) % 40 == 0 ? 40 : (item[4].indexid + 1) % 40}}<br /><br />{{
											cfopData[item[4].indextype][item[4].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[4].indextype][item[4].indexid]['id'])">
									</td>
									<td class="left s">{{
										cfopData[item[4].indextype][item[4].indexid]["algs"][item[4].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td :class="getClass(item[5].indexid + 1)">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[5].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[5].indextype][item[5].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[5].indextype][item[5].indexid]['id'])">
									</td>
									<td class="left s">{{
										cfopData[item[5].indextype][item[5].indexid]["algs"][item[5].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td :class="getClass(item[6].indexid + 1)">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[6].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[6].indextype][item[6].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[6].indextype][item[6].indexid]['id'])">
									</td>
									<td class="left s">{{ cfopData[item[6].indextype][item[6].indexid]["algs"][item[6].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td :class="getClass(item[7].indexid + 1)">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[7].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[7].indextype][item[7].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[7].indextype][item[7].indexid]['id'])">
									</td>
									<td class="left s">{{ cfopData[item[7].indextype][item[7].indexid]["algs"][item[7].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td :class="getClass(item[8].indexid + 1)">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[8].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[8].indextype][item[8].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[8].indextype][item[8].indexid]['id'])">
									</td>
									<td class="left s">{{ cfopData[item[8].indextype][item[8].indexid]["algs"][item[8].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
				<td class="btd s bgreen" v-if="item[9].isname">
					<font size="7">EG2</font>&emsp;底面已还原
				</td>
				<td :class="getClass(item[9].indexid + 1)" v-if="!item[9].isname">
					<div class="divcfop">
						<table>
							<tbody>
								<tr>
									<td class="cfiptdleft s">
										{{ (item[9].indexid + 1) % 40 == 0 ? 40 : (item[9].indexid + 1) % 40 }}<br /><br />{{
											cfopData[item[9].indextype][item[9].indexid]['name'] }}
									</td>
									<td><img class="imgheight"
											:src="getf2lImgUrl(cfopData[item[9].indextype][item[9].indexid]['id'])">
									</td>
									<td class="left s">{{ cfopData[item[9].indextype][item[9].indexid]["algs"][item[9].algid] }}
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</td>
			</tr>
		</tbody>
	</table>
</template>

<script>
import axios from 'axios';
export default {
	name: 'EG',
	data() {
		var cfopData = JSON.parse(JSON.stringify({
			"title": "爱魔方吧&黄小姐的魔方店",
			"sub_title": "CFOP：四步层先",
			"description": "Cross：底层十字",
			"description1": "F2L：前两层归位",
			"description2": "OLL：顶层面位",
			"description3": "PLL：顶层归位",
			"f2l": [
				{
					"id": "1",
					"algs": [
						"上 勾 下 勾 上 勾再 下",
						"( 回 ) 下 勾再 上 勾 下 勾 上",
						"上 勾 上再 回 上再 勾 上",
						"( 回 ) 下 勾再 上 勾再 上 勾 上 回 下",
						"下 提 上 勾再 下 压 上 勾再 下 压 上"
					],
					"name": "S1",
					"group": "Sune",
					"scramble": "压 上再 提 回 压 下 提",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "2",
					"algs": [
						"( 回 ) 下 压 上再 提 回 下 回 上再 勾 下",
						"( 回 ) 下 压 上再 提 上 勾再 下 回 上再",
						"( 勾再 ) 上 勾 下 勾 下 压 上 提 上 勾再 下"
					],
					"name": "S2",
					"group": "Sune",
					"scramble": "压 下 压再 上 提 勾再 压 勾 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "3",
					"algs": [
						"压 下 提 上 勾再 上 勾再 下",
						"上 回 上再 勾 上 勾 压 下 提 上 勾 下",
						"( 勾再 ) 上再 勾 上再 提 回 压 上再 回 上再"
					],
					"name": "S3",
					"group": "Sune",
					"scramble": "压 上再 提 勾再 提 勾 压 下",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "4",
					"algs": [
						"上 回 下 压 下 提 上",
						"( 勾再 ) 上再 勾 下 回 下 压 上 提 下",
						"( 勾 ) 压 回 提 上 回 下 压"
					],
					"name": "S4",
					"group": "Sune",
					"scramble": "提 上 勾 下 压 勾 提",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "5",
					"algs": [
						"( 勾再 ) 上 回 上 回 下 勾 下 回 压 下 提",
						"( 勾再 ) 上 回 上 回 下 勾 下 回 转 上 回 下",
						"上 勾再 下 压 上 勾再 下 勾 上 回 下 压",
						"( 勾 ) 下 提 上再 勾 下 提 下 压 上再 回 下",
						"上 勾 下 回 下 压 上 提 上 勾 下 勾 上 勾再 下"
					],
					"name": "S5",
					"group": "Sune",
					"scramble": "压再 上 勾 压再 下 压再 回 下 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "6",
					"algs": [
						"下 压再 上 勾再 上 回 下 压",
						"压 下 提 上 勾 上 回再 下 压 下 提 上",
						"( 勾 ) 上再 回 上再 压 下 提 上再 勾 上再"
					],
					"name": "S6",
					"group": "Sune",
					"scramble": "提 上 勾 下 勾再 下 压再 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "7",
					"algs": [
						"下 回 上 回 下 勾再 上",
						"( 勾 ) 上 勾再 下 回 上 回 下",
						"( 勾再 ) 下 提 上 回 下 压再 上"
					],
					"name": "AS1",
					"group": "Anti-Sune",
					"scramble": "压 上 提 勾 压 上再 提",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "8",
					"algs": [
						"上 勾再 下 压 下 提 上 回 上 回 下",
						"( 勾再 ) 下 勾 上 回 上再 压 上 提 上 勾 下 回 上",
						"( 回 ) 上 回 上再 勾 上 勾 压 上再 提 上",
						"( 勾再 ) 下 压 下 提 上 勾 上 回 下再 压 上 提 上",
						"( 勾再 ) 上 回 下 勾 上 勾 上再 压 上 提 回再 上 勾 下",
						"( 勾 ) 下 压 上 回 下 勾 压再 回 压再 回 上"
					],
					"name": "AS2",
					"group": "Anti-Sune",
					"scramble": "提 上 勾再 下 压 勾再 提 回 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "9",
					"algs": [
						"( 勾再 ) 提 上 勾 下 勾再 下 压再 上",
						"( 勾 ) 下 压 上 提 上 回再 下 回 下 压 上 提",
						"( 勾再 ) 下 压 上再 提 回 下 回 上 压 下 提 上",
						"( 勾再 ) 上再 回 上再 压 上 提 上再 勾 上再"
					],
					"name": "AS3",
					"group": "Anti-Sune",
					"scramble": "提 上再 压 上再 压 下 回 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "10",
					"algs": [
						"( 勾再 ) 下 压 上 提 上 勾 下",
						"( 勾 ) 上 压 下 提 上 勾 上 回 上再"
					],
					"name": "AS4",
					"group": "Anti-Sune",
					"scramble": "压 下 提 上 提 回 压",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "11",
					"algs": [
						"( 勾 ) 上 勾 上再 提 上 压 上 回 上再 压 上",
						"压 上 提 勾 上 回 上 勾 下 勾 下",
						"( 勾再 ) 下 压再 上 提 下 压再 上 回 下 压 上 提",
						"( 勾 ) 上 勾 下 勾 翻 上 回 上 勾 下 勾 下",
						"上再 压 上 勾再 上 回 下 勾再 提 上",
						"上 勾 下 回 下 压 上 提 上 勾再 下 回 上 回 下"
					],
					"name": "AS5",
					"group": "Anti-Sune",
					"scramble": "压再 上 勾 压再 上 压再 回 下 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "12",
					"algs": [
						"( 勾再 ) 上 勾再 下 勾再 下 压 上 提",
						"( 回 ) 上 回 下 压 上 提 回 下 回 上再 勾 下",
						"( 回 ) 上再 勾 下再 提 勾 压 上再 回 下再"
					],
					"name": "AS6",
					"group": "Anti-Sune",
					"scramble": "压 下 提 上 勾再 上 勾再 下",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "13",
					"algs": [
						"上 回 上再 勾 上再 勾 上再 回 上",
						"下 勾 上再 回 上再 回 上再 勾 下",
						"压 上 勾 下 回 上 勾 下 回 提",
						"( 勾再 ) 压 勾 上 回 下 勾 上 回 下 提",
						"上 勾再 下 勾 上 回 下 勾再 上 回 下",
						"上 回再 下再 回 上再 回 下再 回再 上"
					],
					"name": "Pi1",
					"group": "Pi",
					"scramble": "压 下 压再 上 勾再 上 勾再 下 压",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "14",
					"algs": [
						"( 回 ) 下 回 下 压 上 提 上 回 下 勾再 上",
						"( 勾再 ) 上 勾 下 勾 上 回 左 回 右 下",
						"( 勾 ) 下 勾再 上 勾 下 压 下 提 上 勾 上",
						"( 勾再 ) 上再 回 上再 压 上再 提 上再 勾 上再",
						"上 回 下 勾再 下 压 上 提 勾再 上 勾 下",
						"( 勾再 ) 上 回 下 勾再 压 下 提 上 勾再 上 勾 下",
						"下 压 上 勾再 提 上 勾 下 勾再 下 提 上",
						"( 勾再 ) 下 压 上 勾再 上 回 下 压 勾再 下 提 上"
					],
					"name": "Pi2",
					"group": "Pi",
					"scramble": "压再 勾 压再 下 压再 上 压再 回 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "15",
					"algs": [
						"( 勾再 ) 下 压 上 提 上 回 下 回 上 回 下",
						"上 回 下 压 下 压 上 勾 下 压 上"
					],
					"name": "Pi3",
					"group": "Pi",
					"scramble": "压 下 提 上 勾再 压再 上 勾 下 压",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "16",
					"algs": [
						"( 回 ) 上 回 上 回 下 勾 下 压 上再 提",
						"( 勾 ) 压 上再 回 上再 勾 上再 勾 上再 提",
						"( 回 ) 压 下 提 上 回 上 勾 下 勾 下 压 上 提",
						"压 下 提 上 勾再 上 勾 下 压 下 提 上"
					],
					"name": "Pi4",
					"group": "Pi",
					"scramble": "压 上 勾再 上 勾再 上 压 勾再 上再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "17",
					"algs": [
						"上 勾再 下 回 上 勾 下 勾再 下 压 上 提",
						"( 勾 ) 提 上 勾 下 勾再 下 压 上 回 下 压再 上"
					],
					"name": "Pi5",
					"group": "Pi",
					"scramble": "压 下 回 提 上 压再 回 上 压再 下",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "18",
					"algs": [
						"( 勾再 ) 下 压再 上 勾 下 提 上 勾再 上 回 下 压",
						"( 勾 ) 压 下 提 上 勾再 上 回 下 勾 上 勾再 下",
						"上 回 下 压 下 提 上 回 上 回 下 压 下 提 上",
						"下 压再 上 提 勾再 上 回 下 回 压"
					],
					"name": "Pi6",
					"group": "Pi",
					"scramble": "压 上再 提 上 勾再 提 勾 压 勾 下",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "19",
					"algs": [
						"压 上 勾 下 回 提",
						"下 回 压 下 提 上 勾 上",
						"( 勾再 ) 压 勾 上 回 下 提",
						"( 勾再 ) 下 回 下 压 上 提 勾 上",
						"压 上 提 下 勾再 上 压 下 提",
						"( 回 ) 上 压 上 提 回 下"
					],
					"name": "U1",
					"group": "U",
					"scramble": "压 上 勾 下 回 提",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "20",
					"algs": [
						"( 回 ) 上 勾 下再 回 上 勾再 下 回再 上 回 上",
						"上再 压再 上 勾 上 勾再 上再 提 上 回 上",
						"( 勾 ) 上 回 下 提 上 回 下 压再 回 上 勾 下",
						"( 勾 ) 下 回 上再 勾 下 勾再 上 勾再 下 勾 下",
						"下 压 上 提 下 压 上 提 上 勾 下 回 上 勾 下",
						"( 回 ) 上再 压再 上 勾 下 压 回 上 勾 上再",
						"压再 上再 回 下 压 下 压 回 压",
						"上再 压再 上 勾 下 压 上再 勾再 下 回 上",
						"( 回 ) 压 上 提 上 勾再 下 压再 上再 勾 下 勾 下 回 压"
					],
					"name": "U2",
					"group": "U",
					"scramble": "压 下 压 下 勾 下 回 上再 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "21",
					"algs": [
						"( 回 ) 压 上 勾 下 勾再 提 上 回 下 压",
						"上 勾再 上 回 下 压 下 压再 回 压",
						"压 上 回 下 回 压再 回 上 勾 下 勾 压",
						"逆 勾再 下 回 上再 回 下 回 上 回 下",
						"下再 压再 上 勾 上 勾再 下再 压 上 提 下 压再 上再",
						"压 上 回 上再 压 上 提 上 勾再 下 提",
						"( 勾再 ) 上再 勾再 上 提 回 上再 回 上再 回 提",
						"上 勾 压再 勾 上 勾 上 勾 压再 上",
						"( 勾再 ) 上 回 下 压 下 压再 回 压 勾 上",
						"( 回 ) 提 下 提 上 勾再 压 下 压 上 提",
						"上 勾 下 回 下 压 上 勾再 上 回 下 勾再 提",
						"( 勾 ) 压 下 提 上 勾再 上 回 下 回 提 回 压"
					],
					"name": "U3",
					"group": "U",
					"scramble": "压 上 提 上再 回 压 下 提 勾 上再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "22",
					"algs": [
						"压 下 提 上 回 上 回 下 勾再 上 回 下",
						"( 勾 ) 推 上 回 上 回 下 勾 下 提 上",
						"( 勾再 ) 上 勾 下 勾 上 回 上 回 下 压 下 提",
						"( 勾再 ) 提 上 勾 下 回 下 压 上再 勾 下 勾 上 回再 下",
						"( 回 ) 上 勾 下 回 下 压 上再 回 下 提 下 压 上"
					],
					"name": "U4",
					"group": "U",
					"scramble": "压 下 回 上 提 下 勾 提 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "23",
					"algs": [
						"( 勾 ) 上 回 上再 压 上 提 上 勾 下 回 上 勾 下",
						"( 回 ) 上 勾再 下 勾 下 压再 上 提 下 压再 上",
						"( 回 ) 上 勾 上再 勾 上 勾再 下 压 上再 提",
						"( 勾再 ) 上再 回 下 勾 下 压 上 提 上再 回 下",
						"( 回 ) 上 勾再 下 回 上 勾 下 勾再 提 回 压",
						"( 勾 ) 下再 回再 上 勾 下 勾 压 上 提 上"
					],
					"name": "U5",
					"group": "U",
					"scramble": "压 上再 提 回 上再 回 下 勾 上再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "24",
					"algs": [
						"( 勾 ) 下 勾 下 压 上 提 上 勾再 下 勾 上",
						"( 回 ) 上再 勾 下 回 下 压 上再 提 回 下",
						"( 回 ) 上再 勾 下 回 上再 回 转 下 压再 上",
						"( 勾 ) 上 提 回 下 回 上再 勾 下 回 下 压 上",
						"( 勾 ) 下 压 上再 回 下 压 下 提 上 勾 下 提 上",
						"( 勾再 ) 提 上 勾 下 回 下 压 上再 回 下 压 下 提 上"
					],
					"name": "U6",
					"group": "U",
					"scramble": "压 上再 压 勾 提 上再 压 回 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "25",
					"algs": [
						"压 上 回 下 回 上 勾 下 提",
						"( 勾 ) 提 底 压 顶 回 顶 勾 底",
						"( 回 ) 上 勾 上 回 下 压 下 提"
					],
					"name": "L1",
					"group": "L",
					"scramble": "压 上 提 回 下 回 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "26",
					"algs": [
						"压 下 提 上 勾 上 回 下",
						"( 勾再 ) 顶 回 顶 勾 底 提 底 压",
						"( 回 ) 上 提 回 下 回 上 压",
						"( 勾 ) 提 下 压 上 提 上 勾 下 回 压"
					],
					"name": "L2",
					"group": "L",
					"scramble": "压 下 提 勾再 下 勾再 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "27",
					"algs": [
						"上 勾再 上再 压 上 提 上 勾再 下",
						"( 勾再 ) 下 压再 上 提 下 压再 上再 回 下",
						"( 回 ) 上 勾再 下 压 下 提 上再 勾再 下",
						"( 勾再 ) 下 回 上 勾 下 提 上 勾 下 回 下 压 上再"
					],
					"name": "L3",
					"group": "L",
					"scramble": "压 上 压再 勾再 压 上 提 勾再 压",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "28",
					"algs": [
						"( 勾 ) 下 勾 下 勾再 上 回 下 勾 上 回 上再",
						"( 勾 ) 上再 回 上 勾再 下 勾再 上 回 上再",
						"( 勾再 ) 上再 勾 下 勾再 上 勾再 下 勾 上再",
						"( 勾再 ) 上再 勾 下 回 上 勾 下 勾再 上 回 上",
						"上 回 上 回 上 勾再 下 勾 下 勾 下"
					],
					"name": "L4",
					"group": "L",
					"scramble": "压再 勾 提 勾再 压 勾再 提 勾 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "29",
					"algs": [
						"( 回 ) 上 回 下 勾 上 回 下 压 下 提 上再 勾 下",
						"上 勾 下 回 下 压 上再 提 回 下 回 上",
						"( 回 ) 下 勾再 下 回 压 上再 提 勾 上再",
						"( 回 ) 上 回 下 压 下 提 上再 勾 下 回 下 压 上 提",
						"上 勾 下 回 下 压 上再 回 下 勾 上 勾 下 提",
						"( 回 ) 压 上再 提 回 下 回 上再 勾 下 回 下"
					],
					"name": "L5",
					"group": "L",
					"scramble": "压再 回 压 上再 提 上 压 上再 压",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "30",
					"algs": [
						"下 回 上 勾再 下 压 下 提 上 回 上",
						"( 回 ) 下 提 上 勾 下 回 下 压 上再 回 下 勾再 上",
						"上 勾 上再 提 上 勾 上 回 上再 提 上 压",
						"( 回 ) 压 上 提 上 勾 上再 回 下 压 上 提",
						"( 勾再 ) 下 压 上 回 下 压 上 提 上 勾 下再 提 上",
						"( 勾再 ) 上 勾 下 勾 下 压 上 提 勾再 下 压 上 提"
					],
					"name": "L6",
					"group": "L",
					"scramble": "压再 勾 提 上再 压 回 提 上再 提",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "31",
					"algs": [
						"上 勾 下 回 下 压 上 提",
						"( 勾再 ) 提 顶 压 顶 回 底 勾 底",
						"提 回 压 勾 上 勾 下"
					],
					"name": "T1",
					"group": "T",
					"scramble": "压 下 提 回 下 勾 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "32",
					"algs": [
						"( 勾再 ) 下 提 上 勾 上 回 下 压",
						"压 上 提 上 勾 下 回 下",
						"压 上 提 回 下 回 上",
						"( 勾 ) 上 勾再 压 上 提 勾再 下"
					],
					"name": "T2",
					"group": "T",
					"scramble": "压 上再 提 勾再 下 回 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "33",
					"algs": [
						"( 回 ) 上 勾 压 下 提 上 勾再 上 勾再 上再",
						"( 勾 ) 压 回 上 勾再 下 回 压再 上 勾 下",
						"( 勾再 ) 上 勾再 上再 压 上 提 上 回 下 勾 上 勾再 下",
						"上再 勾再 下 勾再 下 压 上 提 回 下",
						"( 勾再 ) 上再 勾 下 压 下 提 上 回 上 勾 上",
						"( 回 ) 底 回 下 勾再 压 上 勾再 顶 勾 右",
						"( 回 ) 上 回 下 回 上再 压 上 提 上 回 上再",
						"下 回 下 压 上 提 上 回 下 勾 上 回 下 勾再 上"
					],
					"name": "T3",
					"group": "T",
					"scramble": "压 上 勾 提 上 回 上 勾再 上再 压",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "34",
					"algs": [
						"( 回 ) 下 勾 下 勾再 上 勾再 下 勾 上再 回 下",
						"( 勾 ) 下 勾 上 回再 下再 提 上 回 下 压再 上再",
						"上 勾 下 勾 上 勾再 上再 提 上 回 下 压再 上",
						"( 勾 ) 上 勾再 下 勾 底 勾 顶 勾 底 勾再 提 顶",
						"( 勾再 ) 下 勾 下 压 回 上 勾 压再 上再"
					],
					"name": "T4",
					"group": "T",
					"scramble": "压 下 勾 提 勾 压 勾再 上再 提",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "35",
					"algs": [
						"( 勾再 ) 上 勾 下 勾再 上 勾 下 勾 下 压 上 提",
						"( 回 ) 压 上 提 上 勾 下 勾 下 回 上 回 下",
						"( 回 ) 压 上 勾 下 回 上 回 下 回 上 勾 下 提",
						"( 勾再 ) 上 回 拉 逆 下 勾 下 回 上 回 上",
						"( 回 ) 压 回 下 勾 提 下 压 回 上",
						"( 勾 ) 上 勾再 下 勾 上 勾再 下 勾 下 压 上 提"
					],
					"name": "T5",
					"group": "T",
					"scramble": "压 下 勾 提 下 压 回 提 上",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "36",
					"algs": [
						"( 勾 ) 下 勾 上 勾再 上再 压 上 提 上",
						"上 勾再 下 回 上再 回 下 压 下 提",
						"( 回 ) 下 压 上 勾再 上再 压 上 回 上",
						"( 回 ) 下 压 下 提 上再 勾再 下 回 上",
						"( 勾 ) 上 勾 下再 压 上 提 勾 上 勾 下"
					],
					"name": "T6",
					"group": "T",
					"scramble": "压 上 提 勾 上再 回 上 勾 上再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "37",
					"algs": [
						"上再 勾再 上 勾再 上再",
						"上再 勾再 下 勾再 上再",
						"上 回 下 回 上 回 下 勾 上 勾 下",
						"( 回 ) 上 勾 下 勾 上 回 下 勾 上 勾再 下"
					],
					"name": "H1",
					"group": "H",
					"scramble": "压再 勾再 压 勾再 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "38",
					"algs": [
						"( 勾 ) ( 上 回 下 压 下 提 上 ) ( 上 回 下 压 下 提 上 )",
						"( 勾 ) ( 下 压 上 提 上 勾 下 ) ( 下 压 上 提 上 勾 下 )",
						"( 勾 ) 上再 提 勾再 压再 上再 提 上再",
						"拉 勾再 上 勾再 上再 压再 上 勾再",
						"压 ( 上 勾 下 回 ) ( 上 勾 下 回 ) ( 上 勾 下 回 ) 提"
					],
					"name": "H2",
					"group": "H",
					"scramble": "压再 上 压再 上再 勾再 上 压再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "39",
					"algs": [
						"上 勾 下 勾 上 勾 下 压 下 提 上",
						"( 勾再 ) 下 提 上 回 下 压 上 提 上 勾 下",
						"上 回 下 勾 上 勾 下 勾再 压 下 提 上",
						"( 回 ) 上 勾 下再 压 上 提 上 勾 下 勾 上 勾 下",
						"( 勾再 ) 上 回 下 压 下 提 上再 勾 下 勾 上 勾再 下",
						"( 勾 ) 上 回 下 压 回再 下再 压 上 回 上"
					],
					"name": "H3",
					"group": "H",
					"scramble": "压 上 提 上再 勾再 上 勾 上再 勾 上再",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "40",
					"algs": [
						"( 勾 ) 压 上再 回 上再 回 上再 勾 上再 提",
						"下 勾再 上 转 下 勾 下 回 上 回 上",
						"( 回 ) 压 下 提 上 回 上 回 下 勾 下 压 上 提",
						"( 勾 ) 上 勾再 上再 压 上 提 勾再 下 压 上 提",
						"( 回 ) 压 勾再 下 勾再 下 勾再 上 勾再 提",
						"( 回 ) 压 上 勾 下 回 上 提 上 勾 下 回 下",
						"( 勾 ) 上 回 下 压 下 压 上 勾再 上 回 下 压",
						"( 勾 ) 下 压 上 提 上 回 下 勾再 下 压 上 提"
					],
					"name": "H4",
					"group": "H",
					"scramble": "压 上再 回 上再 勾 上再 勾 上再 提",
					"algset": "CLL",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "41",
					"algs": [
						"( 回 ) 提 底 勾再 压再 上 回",
						"( 勾再 ) 上 勾 下 勾 压 上 回 上再 提 上",
						"翻 ( 回 ) 下 压 上再 提 上再 勾再 上",
						"( 回 ) 提 上 左再 勾再 上 提 ( 逆 )",
						"( 勾 ) 上 回 上再 提 上 压 勾 下 压 上"
					],
					"name": "S1",
					"group": "Sune",
					"scramble": "压 下 勾再 压再 下 压",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "42",
					"algs": [
						"上 勾 下 压再 勾 压 上 勾 下",
						"( 勾 ) 压 下 提 上 压 上 回 下 勾 下 提 上",
						"( 勾再 ) 压 上再 回 上再 压 回 压再 回 上",
						"( 勾再 ) 提 下 压 上 回 上 勾 下 回 压 下 提 上",
						"( 勾再 ) 上再 回 上再 压 上再 回 上再 回 压再 回 上",
						"( 勾再 ) 上再 勾 上再 提 上再 勾 上再 回 压再 回 上",
						"( 勾再 ) 推 上 回 上 勾 拉 下 勾再 上 回 上再 压 上再"
					],
					"name": "S2",
					"group": "Sune",
					"scramble": "压 回 上 压再 上 勾再 提 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "43",
					"algs": [
						"( 勾再 ) 压 下 提 上 勾 下 提 上再 勾 下",
						"( 回 ) 下 压 上 勾再 上 回 上再 压再 上 提"
					],
					"name": "S3",
					"group": "Sune",
					"scramble": "提 勾再 提 勾 压再 下 压再 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "44",
					"algs": [
						"提 勾 上 回 下 勾 压 上 勾 下",
						"( 回 ) 上 回 下 压 回 下 压 上再 勾 下 提",
						"( 勾 ) 提 下 压 上再 勾 下 回 压 下 提 上",
						"( 勾再 ) 压 回 上 勾再 下 压再 下 压 上",
						"上 勾 下 提 勾 上 勾再 下 勾再 上 勾 下"
					],
					"name": "S4",
					"group": "Sune",
					"scramble": "压 上再 压 回 压再 回 上 勾 上再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "45",
					"algs": [
						"( 勾 ) 上 回 下 勾 上 回 下 勾 压 上 回 下",
						"( 回 ) 下再 压 回 上 回 上 回 左再",
						"( 勾 ) 上 回 下 勾 上 回 下 回 下 提 上 压",
						"( 回 ) 下 提 上 压 勾 下 提 上 勾 下 提 上",
						"( 勾再 ) 上 勾再 下 勾 下 提 上 压 下 压 上"
					],
					"name": "S5",
					"group": "Sune",
					"scramble": "压再 勾 下 勾 下 勾 提 上再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "46",
					"algs": ["下 压 上再 回 下 勾 上 回 下 压"],
					"name": "S6",
					"group": "Sune",
					"scramble": "压再 上 勾 下 勾 提 勾 压再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "47",
					"algs": [
						"( 回 ) 左 回 上再 压再 回 压",
						"( 勾 ) 下 压 上再 勾 下 提 回 上 回 下",
						"下 提 上 回 提 下 压 上再 勾 下"
					],
					"name": "AS1",
					"group": "Anti-Sune",
					"scramble": "提 上 压再 勾再 上 提",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "48",
					"algs": [
						"( 勾 ) 上 回 下 提 回 压再 上 回 下",
						"上 回 压再 上 勾再 上 回 压",
						"压 上 回 下 勾 下 提 上 勾 提 上 勾 下"
					],
					"name": "AS2",
					"group": "Anti-Sune",
					"scramble": "压 勾 压再 上 勾再 上再 提 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "49",
					"algs": ["提 上 勾 下 回 上 勾 上再 提 上"],
					"name": "AS3",
					"group": "Anti-Sune",
					"scramble": "压 勾再 压 回 压再 上 勾再 下",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "50",
					"algs": [
						"上 回 下 提 回 上 勾 下 回 压",
						"( 回 ) 下 压 上 提 勾 上 回 上再 提 上 压",
						"( 勾 ) 压 上 回 下再 提 上 勾 提 上 勾 下",
						"( 回 ) 上 勾 下 压 上 回 下 勾再 下 压 上"
					],
					"name": "AS4",
					"group": "Anti-Sune",
					"scramble": "压 上再 压再 回 下 压再 下 勾 下",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "51",
					"algs": [
						"( 回 ) 上 勾 下 提 回 上 勾 下 回 上 勾 下",
						"( 勾 ) 提 下 压 上 勾 上 勾 下 回 上 勾 下",
						"( 勾再 ) 上 勾 提 上 勾 上再 回 上 勾 下",
						"下 压再 上 回 上 勾 下 提 上 回 下"
					],
					"name": "AS5",
					"group": "Anti-Sune",
					"scramble": "压再 回 上 提 勾 下 压 上再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "52",
					"algs": [
						"( 勾再 ) 上 回 上再 压 上 回 下 压 上 提",
						"( 勾 ) 压 下 压再 上再 勾 下 勾再 下 提 上"
					],
					"name": "AS6",
					"group": "Anti-Sune",
					"scramble": "压再 下 提 上 回 压 回 压再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "53",
					"algs": [
						"( 勾再 ) 压再 上 勾 下 勾再 上 勾 下 回 压",
						"( 勾再 ) 上再 左再 下 勾 下 回 上 勾再 上 回 上再"
					],
					"name": "Pi1",
					"group": "Pi",
					"scramble": "压 上 压再 上 压再 勾再 下 提",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "54",
					"algs": [
						"( 回 ) 上 回 上再 压 上再 回 下",
						"( 回 ) 上 勾 上再 提 上再 勾 下",
						"( 回 ) 下 压 上再 回 上再 压 上",
						"( 回 ) 下 提 上再 勾 上再 提 上"
					],
					"name": "Pi2",
					"group": "Pi",
					"scramble": "上 勾 上再 提 上再 勾 下",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "55",
					"algs": ["( 回 ) 压 下 压 回 压再 上 勾 上"],
					"name": "Pi3",
					"group": "Pi",
					"scramble": "上 压 勾 上再 提 勾 下 压",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "56",
					"algs": [
						"( 回 ) 上 回 下 勾 上 回 下 压 上 回 下",
						"( 回 ) 下 压 上 回 下 压 上 提 下 压 上",
						"( 回 ) 提 上 勾 下 回 上 勾 下 提 上 勾 下",
						"( 回 ) 压 下 提 上 勾 下 提 上 压 下 提 上"
					],
					"name": "Pi4",
					"group": "Pi",
					"scramble": "压 回 上 回 下 压 回 压再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "57",
					"algs": [
						"( 勾 ) 压 回 上 勾再 下 提 上 勾 下 提",
						"( 回 ) 上 勾 下 勾 上 回 下再 提 上 压 下 提 上",
						"上 回 上再 压 上 勾 上 回 下 回 下 压 上 提",
						"压 上 回 下 回 提 上 勾 下再 提 上",
						"( 勾再 ) 提 下 压 上 提 下 压再 上 回 压"
					],
					"name": "Pi5",
					"group": "Pi",
					"scramble": "压 下 勾再 压再 勾 下 压 勾 提",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "58",
					"algs": [
						"压 上 回 下 压 上 勾再 下 勾 提",
						"( 回 ) 下 提 上 回 下 压 上再 勾 下 提 上 勾 下",
						"( 回 ) 压 下 提 上 勾 上 勾 下 回 下 提 上再 勾 下",
						"( 回 ) 下 压 上 提 下 压 上再 勾 下 回 上 回 下",
						"( 勾再 ) 提 下 压 上 勾 压 下 提 上再 勾 下",
						"( 勾 ) 提 勾 下 压再 上 压 下 提 上 压",
						"上 提 上 回 下 压 上再 勾再 下 回 下",
						"( 勾再 ) 下 勾再 上 勾再 压再 回 压再 上 勾 上"
					],
					"name": "Pi6",
					"group": "Pi",
					"scramble": "压 上 回 上 压 上 回 压再 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "59",
					"algs": [
						"上 勾 下 勾 上 勾 上再 压 上再 回 下",
						"上 回 上再 压 上再 勾 下 回 上 回 下",
						"上 勾 下再 提 上再 回 下 回 上 回 下",
						"右 上再 提 上再 右 回 上再",
						"上 勾 下 勾 上 回 上再 提 上再 勾 下"
					],
					"name": "U1",
					"group": "U",
					"scramble": "压 勾再 压 勾再 压 勾 压再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "60",
					"algs": [
						"( 回 ) 转 下 勾 下 回 上 回 下 回 压再 上再",
						"压 上再 左 下再 压 勾 压再 上再",
						"上 勾 下 提 回 上 勾 下 回 压 下 提 上",
						"( 回 ) 推 回 下 勾 上 回 压 上 勾 上 回",
						"( 勾再 ) 提 下 压 上 勾 上 勾 下 回 压 下 提 上"
					],
					"name": "U2",
					"group": "U",
					"scramble": "上再 压再 勾 压 上再 压 上再 压",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "61",
					"algs": [
						"( 勾 ) 提 勾再 上 勾再 下 勾再 压",
						"( 回 ) 上 回 上再 压再 上 提 勾 上 勾 下",
						"( 勾 ) 上 勾 上 勾 压 上 勾 上 勾 上 勾 上再 压再 上",
						"( 勾 ) 上 勾 上 勾 压 上 勾 上 勾 上 压再 上再 勾 上"
					],
					"name": "U3",
					"group": "U",
					"scramble": "压 勾再 下 压再 上 勾再 提",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "62",
					"algs": [
						"( 勾再 ) 下 压 上 提 下 压 上再 回 下",
						"上 回 下 压 上 回 上再 压 上"
					],
					"name": "U4",
					"group": "U",
					"scramble": "压 下 勾 提 勾再 提 下 压 下",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "63",
					"algs": [
						"( 勾再 ) 下 压 上 提 勾 上 回 下 压 上 回 下",
						"( 回 ) 上 回 下 勾 上 回 下 回 压 上 回 下",
						"( 回 ) 上 回 下 勾 上 回 下 勾 下 提 上 压",
						"( 勾再 ) 提 回 压 勾 下 压 上再 回 下",
						"( 勾再 ) 下 压 上 回 上 勾 下 提 勾 上 回 下"
					],
					"name": "U5",
					"group": "U",
					"scramble": "压 勾再 压 下 压再 上 勾 提",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "64",
					"algs": [
						"( 回 ) 下 压 上 回 下 压 上 回 上 勾 下 提",
						"( 回 ) 下 压 上再 回 下 翻 勾 上 勾 下",
						"( 勾 ) 提 勾 上 勾再 下 压 勾再 压",
						"上 回 下 压 回 下 压 上 提 下 压 上",
						"( 回 ) 下 压 上 回 下 压 上 勾 提 下 压 上",
						"( 勾再 ) 上 勾 下 提 上 勾再 下 勾再 压 下 提 上"
					],
					"name": "U6",
					"group": "U",
					"scramble": "压 回 上再 勾 压 回 压再 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "65",
					"algs": [
						"上 回 下 勾 上 回 上再 提 上 压",
						"( 勾 ) 上 勾 下 提 上 勾再 下 勾再 上 勾 下",
						"( 勾 ) 压 上 回 下 提 上 勾 下 提 上 勾 下"
					],
					"name": "L1",
					"group": "L",
					"scramble": "提 上 压 上再 压 上 勾再 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "66",
					"algs": [
						"( 勾 ) 下 压 上 回 下 压 上再 勾 下 提",
						"( 勾再 ) 下 压 上 提 下 压 上 勾 上 勾再 下",
						"推 回 下 勾 上 勾 下 回 上 勾 下 回 上",
						"( 勾再 ) 压 下 提 上 勾再 上 回 下再 提 上再 勾 下",
						"提 下 压 上 压 下 提 上 压 下 提 上",
						"下 提 上 压 下 压再 上 勾再 下 提 上"
					],
					"name": "L2",
					"group": "L",
					"scramble": "压 下 回 压再 回 下 压再 下",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "67",
					"algs": ["下 勾 上再 回 上再 回 压 上再 回 下"],
					"name": "L3",
					"group": "L",
					"scramble": "压 下 勾 提 回 上再 压 勾 压再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "68",
					"algs": [
						"下 压 上再 勾 下 提 上 勾再 下",
						"上 勾再 下 压 上 回 上再 提 上",
						"( 勾 ) 下 压再 上 提 下 压 上再 勾 下",
						"( 勾 ) 上 回 上再 提 上 压 下 压再 上"
					],
					"name": "L4",
					"group": "L",
					"scramble": "压 上再 压 回 压再 上再 压 上再 提",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "69",
					"algs": [
						"( 勾 ) 上 勾 下 提 上 勾 下 回 压 下 提 上",
						"( 勾再 ) 提 下 压 上 回 上 勾 下 回 上 勾 下",
						"( 勾 ) 顶 勾 底 翻 上 勾再 上 回 上再",
						"上 回 下再 压 上 回 下 压 上再 提 回 下 回 上",
						"上 勾 下 提 勾 上 勾 下 回 上 勾 下"
					],
					"name": "L5",
					"group": "L",
					"scramble": "压 回 下 压再 上 提 勾再 提",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "70",
					"algs": [
						"( 勾 ) 下 勾再 压 上 勾再 上 回 上再 压",
						"( 回 ) 压 上 回 下 勾 下 提 上 勾 下 提 上",
						"( 回 ) 提 勾再 提 上 勾再 下 回 压",
						"( 勾 ) 下 提 上 压 回 下 提 上 勾 下 提 上"
					],
					"name": "L6",
					"group": "L",
					"scramble": "提 勾 上 勾再 下 压 勾再 压",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "71",
					"algs": [
						"( 勾 ) 压 上 回 上再 提 上 勾 下 提 上",
						"上 回 上再 压 上再 勾 下 勾再 下 压 上 提",
						"上 勾 下 勾 上 勾 上再 压 上 回 下 压 上 提",
						"下 压 上 勾再 下 压再 上 提 下 压 上"
					],
					"name": "T1",
					"group": "T",
					"scramble": "压 上再 压再 上 压 上再 压 上再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "72",
					"algs": [
						"( 勾 ) 提 下 压 上再 勾 下 回 上 勾 下",
						"( 勾再 ) 上 回 下 勾再 上 勾再 下 压 上 回 下",
						"( 回 ) 上 勾再 下 压 上 回 下 提 上 勾 下",
						"( 回 ) 上 勾 下 提 勾再 上 勾 下 回 上 勾 下"
					],
					"name": "T2",
					"group": "T",
					"scramble": "压 上再 压再 上 提 勾再 提 上再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "73",
					"algs": [
						"下 压 上再 回 下 回 下 压再 上",
						"( 勾再 ) 上 回 上再 压 上 勾 上 勾再 下"
					],
					"name": "T3",
					"group": "T",
					"scramble": "上 压 勾再 提 勾 上再 提 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "74",
					"algs": [
						"上再 左再 回 下 回 上 回 下 勾 下",
						"( 勾再 ) 下 压 上 提 勾 上 回 下 回 下 提 上 压",
						"( 回 ) 下 勾 压 上再 回 上再 回 压 回 上",
						"( 回 ) 上再 左再 回 下 勾再 下 勾再 下"
					],
					"name": "T4",
					"group": "T",
					"scramble": "压 上再 压 勾再 压 勾 压再 上再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "75",
					"algs": [
						"下 提 上再 勾 下 提 上 勾 下",
						"( 勾再 ) 上 勾 上再 提 上 压 下 提 上",
						"上 勾再 下再 压 上再 回 下 提 上 勾 下"
					],
					"name": "T5",
					"group": "T",
					"scramble": "压 上再 回 压再 勾 压再 上 压再 上再",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "76",
					"algs": [
						"( 回 ) 上 回 下 勾再 压 上 勾再 下 压",
						"( 回 ) 下 压 上 勾再 提 下 压再 上 提",
						"( 回 ) 下 压 上再 勾 下 提 回再 下 压 上 提",
						"( 勾 ) 下 回 上 勾 压再 回 压再 上 勾 上",
						"( 勾再 ) 上 勾 下 勾 压 上 回 下 提 上 勾 下"
					],
					"name": "T6",
					"group": "T",
					"scramble": "压 下 压 回 提 上 提 勾 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "77",
					"algs": [
						"下 压 上再 回 上再 回 压 勾 上",
						"下 压 上再 回 下 压 上 勾 下 提",
						"( 回 ) 上 勾 下 压 上 回 下 回 上 回 下 压",
						"( 回 ) 提 下 压 上 压 下 提 上再 勾 下",
						"( 回 ) 压 上 回 下 提 上 勾 下再 提 上"
					],
					"name": "H1",
					"group": "H",
					"scramble": "压 上再 压 回 提 上 提 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "78",
					"algs": [
						"提 勾 上 回 上再 压再 上 回 压",
						"上 回 下 回 上 回 上再 压再 上 勾 上 勾 下"
					],
					"name": "H2",
					"group": "H",
					"scramble": "压 上 回 上再 压 回 压再 勾 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "79",
					"algs": [
						"下 回 下 压再 勾 提 上 提",
						"( 勾 ) 下 压 上 提 勾再 压 上 勾再 下 压"
					],
					"name": "H3",
					"group": "H",
					"scramble": "压 下 压 回 压再 上 勾 上",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "80",
					"algs": [
						"上 勾 下 提 上 勾 下 回 上 勾 下",
						"( 勾 ) 下 压 上 提 下 压 上 回 下 压 上 提"
					],
					"name": "H4",
					"group": "H",
					"scramble": "压 下 压 上 回 压 勾再 压",
					"algset": "EG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "81",
					"algs": [
						"( 回 ) 压 回 上再 回 下 勾再 上 回 上再 提",
						"( 回 ) 下 压 上再 提 上 勾再 下 回 压再 上再"
					],
					"name": "S1",
					"group": "Sune",
					"scramble": "压 上 勾 上 勾再 提 下 勾再 压再 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "82",
					"algs": [
						"上 勾 下 勾 上 勾再 上 左再 上再",
						"( 回 ) 下 勾再 上 勾 下 勾 下 压再 上再",
						"( 回 ) 上再 压再 上 勾再 上 勾 下 勾 上"
					],
					"name": "S2",
					"group": "Sune",
					"scramble": "压 上再 提 回 压 下 压 上再 压再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "83",
					"algs": [
						"上 回 下 压 下 提 下 压再 上再",
						"( 勾再 ) 下 勾 压 勾 上 回 上再 压 上再"
					],
					"name": "S3",
					"group": "Sune",
					"scramble": "压再 上 勾再 提 勾 提 回 下",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "84",
					"algs": [
						"( 勾 ) 压 上再 提 上再 提 上 回 上",
						"( 勾再 ) 下 提 勾 下 压 上再 勾 下 勾再 上",
						"压 下 提 上 勾再 上 勾再 上 左再 上再"
					],
					"name": "S4",
					"group": "Sune",
					"scramble": "提 上 回 上 压再 上 勾再 下",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "85",
					"algs": [
						"提 下 勾 下 勾再 压 下 勾 下",
						"( 勾再 ) 下 压 下 压再 上 勾 上 勾 下 勾 上",
						"下 勾 下 压 上再 回 压 下 提",
						"( 勾再 ) 下 勾再 上 回 下 压 勾 上 勾 下 回 上"
					],
					"name": "S5",
					"group": "Sune",
					"scramble": "压 上 提 勾 上再 提 上 回 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "86",
					"algs": [
						"上再 左再 下 回 下 压 下 提 上",
						"( 勾 ) 下 勾 压 上 勾 下 提 上 勾 下 回 上",
						"下 压 勾 下 压 上再 勾 下 回 上",
						"( 勾 ) 下 勾 下 回 压 勾 上再 勾 下 回 上",
						"( 勾再 ) 下 勾 压 下 压 上再 勾 下 提 上"
					],
					"name": "S6",
					"group": "Sune",
					"scramble": "提 下 提 勾 上 勾再 提 上再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "87",
					"algs": [
						"( 勾再 ) 下 勾 上 回 上再 压 上 提 上 勾 下 回 下 压再 上再",
						"( 回 ) 上再 勾 上 勾再 下 压 上再 提 下 压再 上再",
						"( 勾再 ) 压 上再 勾再 下 勾 下 勾再 上 回 提",
						"( 勾再 ) 压 勾再 上 回 上再 勾 上 勾再 上 提",
						"( 勾再 ) 压 上 勾 上 勾再 提 下 勾再 压再 上",
						"( 勾再 ) 上再 勾再 上再 提 上 勾 下 勾再 上 回 提",
						"( 勾再 ) 下 勾再 上再 回 下 勾 下 压 上 压 上再"
					],
					"name": "AS1",
					"group": "Anti-Sune",
					"scramble": "压 上 压 勾 提 勾 上 压再 回 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "88",
					"algs": ["下 回 上 回 下 勾再 下 压再 上再"],
					"name": "AS2",
					"group": "Anti-Sune",
					"scramble": "压 上 提 勾 压 上再 压 上再 压再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "89",
					"algs": [
						"( 勾再 ) 下 压 上 提 上 勾 上 左再 上再",
						"( 回 ) 提 回 下 勾 下 勾再 压 上再",
						"( 勾 ) 上 压 下 提 上 勾 上 回 左再 上再"
					],
					"name": "AS3",
					"group": "Anti-Sune",
					"scramble": "压再 上 压再 回 下 压 勾 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "90",
					"algs": [
						"下 勾再 上 回 上再 提 上 回 压 上",
						"( 回 ) 下 勾 下 压 上再 压 上再 提"
					],
					"name": "AS4",
					"group": "Anti-Sune",
					"scramble": "压 下 压 下 压再 下 勾再 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "91",
					"algs": [
						"上再 左再 上再 提 上 勾 下 勾再 下 压再 上",
						"下 回 上 回 下 回 下 压再 上 提 上",
						"( 勾 ) 下 压 上 回 下 提 回 上 勾 下 压再 上"
					],
					"name": "AS5",
					"group": "Anti-Sune",
					"scramble": "压 上再 压 勾 压 勾 上 勾再 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "92",
					"algs": ["( 勾再 ) 上再 压再 上 压 上 提 上 勾 下"],
					"name": "AS6",
					"group": "Anti-Sune",
					"scramble": "压 上 勾 提 勾 上再 提 上再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "93",
					"algs": ["压 回 上 勾再 上 回 下 勾 下 提"],
					"name": "Pi1",
					"group": "Pi",
					"scramble": "压 下 压再 下 压再 回 上再 回 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "94",
					"algs": ["下 勾再 上再 回 下 压再 上再 提"],
					"name": "Pi2",
					"group": "Pi",
					"scramble": "压 上再 压再 上 勾 上再 勾再 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "95",
					"algs": [
						"( 勾再 ) 下 提 勾 下 压 上再 勾再 下 勾 上",
						"下 压 上 勾 下 回 上 勾再 下 回 压 上"
					],
					"name": "Pi3",
					"group": "Pi",
					"scramble": "压 上再 压 下 压再 下 勾再 提 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "96",
					"algs": ["( 勾 ) 下 压 回 上 勾 下 压再 勾再 上"],
					"name": "Pi4",
					"group": "Pi",
					"scramble": "压 上再 勾再 提 勾 压 下 勾 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "97",
					"algs": [
						"( 勾 ) 下 回 下 压再 上再 勾 下 压再 上",
						"( 回 ) 下 提 下 压再 上再 勾 下 勾再 上",
						"( 回 ) 下 提 上 回 上再 压再 上 勾再 上"
					],
					"name": "Pi5",
					"group": "Pi",
					"scramble": "压 上 压 上再 压再 回 压 勾再 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "98",
					"algs": ["( 勾 ) 下 勾再 上 回 上再 压再 上 压 上"],
					"name": "Pi6",
					"group": "Pi",
					"scramble": "压 上再 压 上再 压再 回 压 回 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "99",
					"algs": [
						"压 回 上 勾再 上 回 下 勾再 下 回 提",
						"( 勾 ) 上再 勾再 上 勾 下 勾 提 上 回 上"
					],
					"name": "U1",
					"group": "U",
					"scramble": "压 上 压 勾再 上再 压再 勾 提 勾 上再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "100",
					"algs": [
						"压 上 勾 下 回 压 上再 左再",
						"下 回 压 下 提 上 勾 下 压再 上再"
					],
					"name": "U2",
					"group": "U",
					"scramble": "压再 上再 压 下 提 上 勾 压",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "101",
					"algs": [
						"( 回 ) 下 回 上 勾 下 压再 上 回 下 勾 上",
						"( 勾 ) 上 勾 下 回 上 左再 下 勾 上 回 下"
					],
					"name": "U3",
					"group": "U",
					"scramble": "压 上 压 上再 压再 勾再 压 回 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "102",
					"algs": [
						"上再 压再 上 勾 上 勾再 上再 压 上 提 上",
						"( 勾再 ) 下 勾 下 提 上 回 上 勾 下 压再 上"
					],
					"name": "U4",
					"group": "U",
					"scramble": "压 上 提 勾 下 压再 勾 压 回 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "103",
					"algs": [
						"( 回 ) 上再 左再 下 勾 下 回 下 压 上 提",
						"( 回 ) 上 回 下 勾再 上 左 下 勾再 上 回 下"
					],
					"name": "U5",
					"group": "U",
					"scramble": "压 下 压 上 勾 提 回 上再 压再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "104",
					"algs": [
						"( 回 ) 上再 左再 上再 压 上 提 上 勾 下 回 下",
						"( 回 ) 下 压 上 勾再 下 回 上 勾再 下 压 上"
					],
					"name": "U6",
					"group": "U",
					"scramble": "压 上 回 上 提 下 提 勾再 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "105",
					"algs": [
						"下 回 下 提 上 回 上 回 下 压 上",
						"压 勾再 下 勾 上 勾再 上 提",
						"上再 左再 上再 压 下 提 上 勾 上 回 下",
						"压 回 上 勾 上 回 下 勾 上 提"
					],
					"name": "L1",
					"group": "L",
					"scramble": "压 下 勾再 下 回 上 勾再 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "106",
					"algs": [
						"( 勾 ) 上再 左再 下 勾 上 回 下 压 下 提",
						"( 勾 ) 提 上 提 回 上再 压 上 勾再 下"
					],
					"name": "L2",
					"group": "L",
					"scramble": "提 上 压再 上 压 回 上再 压",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "107",
					"algs": ["下 回 压再 上 勾再 下 勾再 压 上"],
					"name": "L3",
					"group": "L",
					"scramble": "压 上 勾再 提 勾再 压 上再 回 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "108",
					"algs": [
						"( 勾再 ) 下 回 上 勾 下 提 上 勾 下 回 下 提 上再",
						"上 勾再 上再 压 上 提 上 勾再 上 左再 上再"
					],
					"name": "L4",
					"group": "L",
					"scramble": "压 上 勾 压 勾再 压再 勾 下 提 下",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "109",
					"algs": ["压 下 提 上 勾 上 回 上 左再 上再"],
					"name": "L5",
					"group": "L",
					"scramble": "压 上再 回 提 下 勾 提 勾 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "110",
					"algs": [
						"( 回 ) 上 勾 上 回 下 压 下 提 上再 左再 上再",
						"( 勾 ) 提 上 勾 下 回 下 压 下 压再 上再"
					],
					"name": "L6",
					"group": "L",
					"scramble": "提 上再 勾 上 压 下 压 回 下",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "111",
					"algs": ["压 上 提 上 勾 下 回 上 左再 上再"],
					"name": "T1",
					"group": "T",
					"scramble": "提 上再 勾 提 下 压再 下 压",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "112",
					"algs": [
						"上 勾 下 回 下 压 上 提 上再 左再 上再",
						"( 勾再 ) 推 回 下 压 下 提 上 勾 下 勾再 上再"
					],
					"name": "T2",
					"group": "T",
					"scramble": "压 上再 回 上 勾 上再 勾 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "113",
					"algs": [
						"( 勾再 ) 下 勾 下 压 回 上 勾 上再",
						"( 勾 ) 下 勾 下 压 上再 勾再 下 回 上",
						"( 勾 ) 下 勾 上 勾再 下再 提 上 回 上"
					],
					"name": "T3",
					"group": "T",
					"scramble": "压 下 压 下 勾 下 回 压再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "114",
					"algs": [
						"( 勾 ) 上再 压再 上 回 压 下 提 上 勾 上",
						"( 回 ) 上再 左再 上再 压 上 勾 下 回 提",
						"( 回 ) 上再 压再 上 回 下 压 上 提 勾 上"
					],
					"name": "T4",
					"group": "T",
					"scramble": "压 上 勾 下 回 压 上再 压再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "115",
					"algs": [
						"( 勾再 ) 下 压再 上 回 下 勾 下 压 上 回 上",
						"( 勾 ) 下 勾 上 勾再 上再 压 上 提 下 压再 上再",
						"( 回 ) 下 压 下 提 上再 勾再 下 回 下 压再 上再"
					],
					"name": "T5",
					"group": "T",
					"scramble": "压 上 勾 下 勾再 压 上再 提 上 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "116",
					"algs": [
						"下 提 勾 上 勾再 下 提 勾 上",
						"( 勾再 ) 下 勾再 下 压再 上 压再 上",
						"( 勾再 ) 上 勾再 上 压再 下 勾再 下",
						"( 勾再 ) 下 回 压 上 勾再 下 回 压 上",
						"( 勾 ) 下 勾 提 上 勾再 下 勾 提 上",
						"( 回 ) 下 压 回 上 勾再 下 压 回 上"
					],
					"name": "T6",
					"group": "T",
					"scramble": "压 上再 压 上再 提 勾再 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "117",
					"algs": [
						"( 回 ) 上再 压 勾再 压再 上再 提 上再",
						"( 回 ) 推 上再 回 上再 勾再 压再 勾 上再"
					],
					"name": "H1",
					"group": "H",
					"scramble": "压再 上 压再 上再 勾再 下 压再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "118",
					"algs": [
						"上再 勾再 上 勾再 左再 上再",
						"上再 勾再 下 勾再 压再 上再",
						"上再 压再 勾再 上 勾再 上再",
						"上再 压再 勾再 下 勾再 上再"
					],
					"name": "H2",
					"group": "H",
					"scramble": "压再 上再 勾再 压 勾再 压再",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "119",
					"algs": [
						"下 回 上 勾再 上再 提 上 回 压 上",
						"( 勾 ) 下 回 压 上 回 上 勾 下 勾再 下 压"
					],
					"name": "H3",
					"group": "H",
					"scramble": "压 下 勾再 提 上再 提 上 压再 上",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "120",
					"algs": [
						"上 勾再 左再 下 勾 上 回 左 下",
						"下 回 上 回 上 回 下 压 勾再 下 回 上"
					],
					"name": "H4",
					"group": "H",
					"scramble": "压 下 勾 提 回 压 上再 勾再 提",
					"algset": "EG-2",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "121",
					"algs": [
						"( 勾再 ) 下 压 上再 提 上再 勾再 上",
						"( 勾再 ) 下 压 勾再 下再 压 下"
					],
					"name": "S1",
					"group": "Sune",
					"scramble": "上 提 上再 勾再 提 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "122",
					"algs": [
						"( 回 ) 上 勾 上再 提 勾 压再 上再 提",
						"上 回 下 勾 上 勾再 下 勾 上再 回 上再"
					],
					"name": "S2",
					"group": "Sune",
					"scramble": "压 下 勾再 压 上再 压 回 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "123",
					"algs": [
						"( 勾再 ) 压 下 提 上再 勾再 上 回 上再",
						"( 勾 ) 上 压 下 提 上 回 下 勾 上 回 下"
					],
					"name": "S3",
					"group": "Sune",
					"scramble": "下 勾再 下 勾 上再 提 勾再 压",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "124",
					"algs": ["( 勾 ) 上再 回 上再 提 上 勾再 下 勾再 下 压"],
					"name": "S4",
					"group": "Sune",
					"scramble": "压 下 压 上再 压 勾 上再 压再 下",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "125",
					"algs": [
						"( 勾再 ) 压再 上 提 勾 下 压 回 上再",
						"上 勾再 下 勾 压 上 提 上再 回 上"
					],
					"name": "S5",
					"group": "Sune",
					"scramble": "压再 下 勾 提 勾 提 勾 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "126",
					"algs": [
						"( 回 ) 上 勾再 上 回 上再 压 上再 提",
						"( 勾再 ) 下再 回 上 回 压 下 提 上再"
					],
					"name": "S6",
					"group": "Sune",
					"scramble": "压 上再 提 上再 勾 下 勾再 下",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "127",
					"algs": [
						"( 勾再 ) 拉 上 回 上再 勾 上再 左再 下",
						"( 勾 ) 上再 勾 上再 压 上 提 上 勾 下 勾 下",
						"( 勾再 ) 下 勾再 上再 压 上再 提 上",
						"( 勾再 ) 上 提 上再 勾再 提 上"
					],
					"name": "AS1",
					"group": "Anti-Sune",
					"scramble": "下 压 勾再 上再 压 下",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "128",
					"algs": [
						"( 勾 ) 上再 勾 上再 回 上 勾再 下 回 上 勾 下",
						"( 勾 ) 上 回 下 回 压 上 提 下 压 上 提",
						"下 勾 上 回 下 勾再 上 回 上再 勾 上再"
					],
					"name": "AS2",
					"group": "Anti-Sune",
					"scramble": "压 下 压再 勾再 压 上再 勾 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "129",
					"algs": [
						"( 回 ) 压 上再 提 上再 勾 下 勾再 下",
						"( 勾再 ) 提 勾 压 上再 勾再 下 勾 上再",
						"( 回 ) 上再 压 上 提 勾 下 勾 上再"
					],
					"name": "AS3",
					"group": "Anti-Sune",
					"scramble": "上 勾再 上 回 上再 压 上再 提",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "130",
					"algs": [
						"( 回 ) 提 上 勾再 上 勾再 下 压 上再 勾 上再",
						"( 回 ) 压 下 提 上 勾再 上再 回 上再 压 上再 提"
					],
					"name": "AS4",
					"group": "Anti-Sune",
					"scramble": "压 上 提 上再 提 勾再 压 回 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "131",
					"algs": [
						"提 勾再 上 勾 下 回 下 压再 上再 提 下",
						"( 勾再 ) 上再 勾 上再 勾再 下 压 上 提 上 回 下",
						"压再 上 回 上再 回 上再 回 下 压 下",
						"( 勾 ) 提 上再 勾 提 上再 回 上 勾再 提",
						"下 勾再 上 回 提 回 压 上再 勾 下"
					],
					"name": "AS5",
					"group": "Anti-Sune",
					"scramble": "压再 上 提 勾 下 压 回 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "132",
					"algs": [
						"( 勾再 ) 上再 勾 下 勾再 上再 压 上 提",
						"( 回 ) 上 勾 下 回 上 勾 下 压 上 提 下"
					],
					"name": "AS6",
					"group": "Anti-Sune",
					"scramble": "压 上 勾再 上再 压 下 回 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "133",
					"algs": [
						"( 勾再 ) 压 上 提 下 压 上再 提 下 勾再 上",
						"( 勾再 ) 下 提 上再 提 上再 勾再 压 上",
						"( 回 ) 上 压 下 提 勾 上 回 上再 压 上 提",
						"( 勾再 ) 上再 左再 下 回 上再 压 上再 回 下"
					],
					"name": "Pi1",
					"group": "Pi",
					"scramble": "上 压 上再 勾再 提 勾再 提 下",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "134",
					"algs": [
						"( 回 ) 上 勾 下 回 上 勾再 上 回 上再",
						"( 回 ) 上再 勾 下 勾再 下 勾 上 回 下",
						"( 勾 ) 下再 回 上 勾再 上 回 下 勾 上",
						"( 回 ) 上 回 下 勾再 上再 回 上 勾再 上",
						"( 勾 ) 下 勾 上 勾再 上再 勾 下 勾再 下",
						"( 勾再 ) 下 勾再 下 勾 上再 勾再 上 勾 下",
						"( 勾再 ) 上 勾再 上 回 上再 勾再 下 回 上"
					],
					"name": "Pi2",
					"group": "Pi",
					"scramble": "压 上 压再 回 压再 上 提",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "135",
					"algs": [
						"( 勾再 ) 上 提 勾 下 压再 勾 上 压",
						"( 勾再 ) 上 提 勾 上再 回 下 提 回 上再 提 下",
						"( 勾再 ) 压 回 下 回 下 压 上再 回 上再 回 压"
					],
					"name": "Pi3",
					"group": "Pi",
					"scramble": "压 勾 压 上再 回 上 提 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "136",
					"algs": [
						"( 回 ) 上再 勾 下 压 上 提 勾 下",
						"( 回 ) 下 压 下 提 勾 下 勾再 下",
						"( 勾 ) 上 提 勾 压 回 上 勾再 上",
						"上 压 下 提 上 回 上再 压 上 提"
					],
					"name": "Pi4",
					"group": "Pi",
					"scramble": "上 回 压 下 提 上 回 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "137",
					"algs": [
						"( 勾 ) 上 回 下 压 上 提 上再 勾再 上",
						"上再 勾 下 勾 下 回 上 勾再 上再 压 上 提",
						"( 回 ) 上 压 下 压 上 勾 下 勾再 压",
						"( 勾再 ) 压 上再 提 上再 勾 上再 回 上 回 下"
					],
					"name": "Pi5",
					"group": "Pi",
					"scramble": "压 勾 压 上再 勾 提 勾再 上再 提",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "138",
					"algs": [
						"( 勾 ) 上 勾 下 勾 上再 回 上再 压 上再 提",
						"( 勾再 ) 下 勾再 上再 压 下 提 上 勾 下",
						"( 回 ) 下 勾 上 提 回 压 上再 勾再 下",
						"提 回 压 上再 勾 上再 勾再 上 勾再 上"
					],
					"name": "Pi6",
					"group": "Pi",
					"scramble": "压 上再 回 压 上 压 回 压 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "139",
					"algs": [
						"下 勾 下 回 上 回 下 回 上再",
						"( 回 ) 上再 回 下 回 上 回 下 勾 下",
						"上 回 上 勾 下 勾 上 勾 上再",
						"上 回 下 回 上再 回 下 勾 上 回 下",
						"( 勾 ) 上 勾再 上 勾再 上 勾 上再",
						"( 勾再 ) 下 回 上 勾再 上再 勾 下 勾 下"
					],
					"name": "U1",
					"group": "U",
					"scramble": "上 勾再 上 勾再 上 勾 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "140",
					"algs": [
						"( 勾再 ) 上再 勾 上再 提 上再 提 上再 压 上再",
						"( 回 ) 上 压 下 提 上 回 下 提 回 压",
						"( 勾 ) 上再 左再 下 回 上再 压 上 勾 上 勾再 下",
						"压再 上 勾 上 回 上再 压 回 上 提"
					],
					"name": "U2",
					"group": "U",
					"scramble": "压再 上再 勾 上 勾再 上 压再 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "141",
					"algs": [
						"( 勾 ) 上 勾 下 压 上再 提 上 回 下",
						"上再 压 上 勾 下 回 上再 勾再 上再 压",
						"上 回 压 下 提 上 勾 上 勾再 上再",
						"上再 勾再 下 回 下 压 上 提 勾 下",
						"( 回 ) 下 回 上 右 下再 压 回 压 上"
					],
					"name": "U3",
					"group": "U",
					"scramble": "上 勾再 提 勾再 压 勾再 下",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "142",
					"algs": [
						"( 回 ) 提 回 压 上再 回 下 勾 上 回 下",
						"( 回 ) 上再 勾 下 勾 下 压 上 提 上 勾 上再"
					],
					"name": "U4",
					"group": "U",
					"scramble": "压 上 压 下 压 回 提 上 压再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "143",
					"algs": [
						"( 回 ) 上再 勾 下 勾再 下 提 回 压",
						"上 压 下 提 回 上 回 下 勾 上 回 下"
					],
					"name": "U5",
					"group": "U",
					"scramble": "提 下 压 勾再 压 上 压 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "144",
					"algs": [
						"( 勾 ) 上再 回 上 勾再 上 压 上 提",
						"( 回 ) 压 下 提 勾 上再 勾 下 勾 下",
						"( 勾再 ) 压 上 提 勾 上再 勾 下 勾再 下",
						"下 勾 压 上再 提 上 勾再 上",
						"( 勾再 ) 上再 压 上再 提 勾再 上再 勾 上再 勾再 下"
					],
					"name": "U6",
					"group": "U",
					"scramble": "压 下 提 下 勾再 下 勾 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "145",
					"algs": [
						"上再 勾 下 回 压 上再 提 勾 下",
						"( 勾再 ) 上再 压 上 提 上 勾 上再 勾 上再",
						"( 回 ) 上 勾再 压 下 提 上 勾再 上 勾 上再"
					],
					"name": "L1",
					"group": "L",
					"scramble": "压再 上 压再 上 压 上再 压再 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "146",
					"algs": [
						"( 勾再 ) 上 回 下 回 上再 回 上再 压 上 提",
						"( 勾 ) 上再 勾 上再 勾 压 上 提 上 勾 上再",
						"( 勾再 ) 压 下 提 上再 回 下 回 上再 回 上再"
					],
					"name": "L2",
					"group": "L",
					"scramble": "压再 上 回 下 勾再 下 勾 压",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "147",
					"algs": [
						"下 勾 下 勾 上再 回 上 勾再 下",
						"( 回 ) 上 勾再 下 勾 上再 回 上 回 上"
					],
					"name": "L3",
					"group": "L",
					"scramble": "压 上 勾再 下 压 回 上再 勾 压再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "148",
					"algs": [
						"( 回 ) 下 勾 下 回 上 勾 下 压 上再 提 上",
						"下 压 勾再 上再 压 上 勾再 上 勾再 上再"
					],
					"name": "L4",
					"group": "L",
					"scramble": "压 下 压再 回 压 上 提 勾再 压",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "149",
					"algs": ["提 勾 压 上 勾再 上 回 上再"],
					"name": "L5",
					"group": "L",
					"scramble": "压 上再 回 上 勾 压再 回 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "150",
					"algs": [
						"( 勾 ) 上 回 上 回 上再 回 压 上 提",
						"上 回 下 旋 上 勾 上再 提 上",
						"( 勾再 ) 下 勾再 下 压 上再 提 回 上"
					],
					"name": "L6",
					"group": "L",
					"scramble": "提 上再 提 勾再 上再 提 回 上再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "151",
					"algs": [
						"( 勾 ) 压 下 提 上再 勾 上再 勾 上 勾 下",
						"上再 勾 上再 勾 上 勾 上再 压 上 提",
						"( 回 ) 上再 回 下 压 下 提 回 上再 回 上再"
					],
					"name": "T1",
					"group": "T",
					"scramble": "压 勾再 压 上 压再 上 压 下",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "152",
					"algs": [
						"( 勾 ) 上 回 压 上再 提 勾 上 回 上再",
						"上再 回 下 勾再 下 压 上 提 勾再 下",
						"上再 回 上再 回 下 压 下 提 上再",
						"上 回 下 回 下 压 上 提 上再 回 上再",
						"( 勾 ) 下 勾 下 回 上再 勾 下 压 下 提",
						"上 勾 下 压再 上 回 上再 勾再 下 回 压"
					],
					"name": "T2",
					"group": "T",
					"scramble": "压 上 回 压再 回 提 上 压再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "153",
					"algs": [
						"( 勾再 ) 上 勾再 下 勾 下 回 上 勾再 上 勾 下",
						"( 勾再 ) 上 勾再 下 勾再 上 勾再 上 回 上再",
						"( 勾再 ) 上再 勾 下 勾再 下 勾再 上 勾再 下"
					],
					"name": "T3",
					"group": "T",
					"scramble": "压 下 压再 勾 下 勾再 上 压",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "154",
					"algs": [
						"( 勾 ) 压 上 提 下 压 上再 提 勾 下 勾 上",
						"( 勾再 ) 上再 回 压再 上 勾再 下 勾再 下 压再",
						"( 勾再 ) 上 提 下再 回再 压 上 勾 下 压 上"
					],
					"name": "T4",
					"group": "T",
					"scramble": "上 压再 上 压再 上 勾 上再 压再",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "155",
					"algs": [
						"上再 回 下 压 下 提 上 回 上 回 上再",
						"( 勾再 ) 上 勾 下 回 上 勾 上再 提 勾 压",
						"( 勾再 ) 下 勾再 下 回 上 勾 下 压 下 提",
						"( 勾再 ) 压再 上再 压 上再 勾 上再 回 压再 上",
						"下 勾再 下 勾再 压 上再 提 上再 回 上"
					],
					"name": "T5",
					"group": "T",
					"scramble": "压 下 提 上 压 下 压再 勾 压",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#222' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "156",
					"algs": ["( 回 ) 下 压 上再 提 下 勾再 压 上 提"],
					"name": "T6",
					"group": "T",
					"scramble": "压 下 提 勾再 上 压 上再 提 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#222' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "157",
					"algs": ["推 上 勾再 上 回 下 勾 提 上", "上 压再 上 提 下 压 回 压"],
					"name": "H1",
					"group": "H",
					"scramble": "压 下 压 下 回 上 压再 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#222' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#222' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "158",
					"algs": [
						"上再 勾 下 勾 上 回 上 勾 下 勾 上再",
						"上再 回 上 回 下 勾 下 回 上 回 上再"
					],
					"name": "H2",
					"group": "H",
					"scramble": "压 勾 上再 回 上 压再 回 压 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#222' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#222' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#777' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "159",
					"algs": [
						"( 回 ) 提 下 回 压再 上 回 压 下",
						"压 下 提 上 勾再 下 提 勾再 压 下",
						"( 回 ) 提 下 勾再 压再 上再 提 下 回 压再 上再",
						"( 回 ) 上再 左再 下 勾 下 提 上 勾 下 回 上 勾 下"
					],
					"name": "H3",
					"group": "H",
					"scramble": "上 提 勾 下 压再 勾 上 压",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#777' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#222' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#777' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#222' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#222' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#777' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#222' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#777' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#777' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#222' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#777' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#222' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#777' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#777' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#222' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#777' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#222' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#222' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
				},
				{
					"id": "160",
					"algs": [
						"上 回 压 下 提 上 回 上再",
						"上 勾再 上 回 压 上 提 上",
						"( 勾再 ) 提 回 压 上再 回 下再 压 上 提"
					],
					"name": "H4",
					"group": "H",
					"scramble": "上 提 勾 压 回 上 勾再 上",
					"algset": "LEG-1",
					"svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100.0 95.73195876288659\">\n<style>\npolygon { stroke: black; stroke-width: 0.5px; stroke-linejoin: round;}\n</style><polygon fill='#222' points='77.74 90.73 59.19 90.73 53.62 83.12 72.18 83.12'/>\n<polygon fill='#777' points='59.19 90.73 40.63 90.73 46.38 83.12 53.62 83.12'/>\n<polygon fill='#222' points='40.63 90.73 22.07 90.73 27.64 83.12 46.38 83.12'/>\n<polygon fill='#777' points='22.07 90.73 16.32 73.10 21.89 65.31 27.64 83.12'/>\n<polygon fill='#777' points='16.32 73.10 10.57 55.47 19.66 58.44 21.89 65.31'/>\n<polygon fill='#777' points='10.57 55.47 5.00 37.85 13.91 40.63 19.66 58.44'/>\n<polygon fill='#222' points='5.00 37.85 19.85 26.90 28.94 29.68 13.91 40.63'/>\n<polygon fill='#777' points='19.85 26.90 34.88 15.95 34.88 25.41 28.94 29.68'/>\n<polygon fill='#777' points='34.88 15.95 49.91 5.00 49.91 14.46 34.88 25.41'/>\n<polygon fill='#777' points='49.91 5.00 64.94 15.95 65.12 25.41 49.91 14.46'/>\n<polygon fill='#222' points='64.94 15.95 79.97 26.90 70.88 29.68 65.12 25.41'/>\n<polygon fill='#222' points='79.97 26.90 95.00 37.85 85.91 40.63 70.88 29.68'/>\n<polygon fill='#777' points='95.00 37.85 89.25 55.47 80.15 58.44 85.91 40.63'/>\n<polygon fill='#222' points='89.25 55.47 83.49 73.10 77.93 65.31 80.15 58.44'/>\n<polygon fill='#777' points='83.49 73.10 77.74 90.73 72.18 83.12 77.93 65.31'/>\n<polygon fill='#777' points='72.18 83.12 53.62 83.12 59.19 65.12 77.93 65.31'/>\n<polygon fill='#222' points='53.62 83.12 46.38 83.12 40.63 65.12 59.19 65.12'/>\n<polygon fill='#777' points='27.64 83.12 21.89 65.31 40.63 65.12 46.38 83.12'/>\n<polygon fill='#222' points='21.89 65.31 19.66 58.44 34.88 47.49 40.63 65.12'/>\n<polygon fill='#777' points='13.91 40.63 28.94 29.68 34.88 47.49 19.66 58.44'/>\n<polygon fill='#222' points='28.94 29.68 34.88 25.41 49.91 36.73 34.88 47.49'/>\n<polygon fill='#222' points='49.91 14.46 65.12 25.41 49.91 36.73 34.88 25.41'/>\n<polygon fill='#777' points='65.12 25.41 70.88 29.68 64.94 47.49 49.91 36.73'/>\n<polygon fill='#777' points='85.91 40.63 80.15 58.44 64.94 47.49 70.88 29.68'/>\n<polygon fill='#777' points='80.15 58.44 77.93 65.31 59.19 65.12 64.94 47.49'/>\n<polygon fill='#222' points='59.19 65.12 40.63 65.12 34.88 47.49 49.91 36.73 64.94 47.49'/>\n</svg>"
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
		var f2ltable = [/* [
			{ indexid: -1 , algid:0},
			{ indexid: 5 , algid:0},
			{ indexid: 11 , algid:0},
			{ indexid: 17 , algid:0},
			{ indexid: 23 , algid:0},
			{ indexid: 29 , algid:0},
			{ indexid: 35 }], */
			[{ indexid: -1, algid: 0 },
			{ indexid: 5, algid: 0 },
			{ indexid: 11, algid: 0 },
			{ indexid: 17, algid: 3 },
			{ indexid: 23, algid: 0 },
			{ indexid: 29, algid: 0 },
			{ indexid: 35, algid: 1 }],
			[{ indexid: 0, algid: 0 },
			{ indexid: 6, algid: 0 },
			{ indexid: 12, algid: 0 },
			{ indexid: 18, algid: 0 },
			{ indexid: 24, algid: 0 },
			{ indexid: 30, algid: 0 },
			{ indexid: 36, algid: 0 }],
			[{ indexid: 1, algid: 0 },
			{ indexid: 7, algid: 0 },
			{ indexid: 13, algid: 4 },
			{ indexid: 19, algid: 6 },
			{ indexid: 25, algid: 0 },
			{ indexid: 31, algid: 2 },
			{ indexid: 37, algid: 4 }],
			[{ indexid: 2, algid: 0 },
			{ indexid: 8, algid: 0 },
			{ indexid: 14, algid: 1 },
			{ indexid: 20, algid: 1 },
			{ indexid: 26, algid: 0 },
			{ indexid: 32, algid: 3 },
			{ indexid: 38, algid: 0 }],
			[{ indexid: 3, algid: 0 },
			{ indexid: 9, algid: 0 },
			{ indexid: 15, algid: 3 },
			{ indexid: 21, algid: 0 },
			{ indexid: 27, algid: 4 },
			{ indexid: 33, algid: 2 },
			{ indexid: 39, algid: 0 }]]
		var op = [
    [{
        indexid: -1,
        indextype: "f2l", isname: true
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 7,
        indextype: "f2l", isname: true
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 15,
        indextype: "f2l", isname: true
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 4,
        indextype: "f2l", isname: false
        , algid: 2, showid: 0, showindex: 0
    },
    {
        indexid: 10,
        indextype: "f2l", isname: false
        , algid: 1, showid: 0, showindex: 0
    },
    {
        indexid: 16,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 22,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 28,
        indextype: "f2l", isname: false
        , algid: 1, showid: 0, showindex: 0
    },
    {
        indexid: 34,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: -1,
        indextype: "f2l", isname: true
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 21,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 40,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 48,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 56,
        indextype: "f2l", isname: false
        , algid: 3, showid: 0, showindex: 0
    },
    {
        indexid: 64,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 72,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 80,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 88,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 96,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 104,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 112,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 41,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 49,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 57,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 65,
        indextype: "f2l", isname: false
        , algid: 5, showid: 0, showindex: 0
    },
    {
        indexid: 73,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 81,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 89,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 97,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 105,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 113,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 42,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 50,
        indextype: "f2l", isname: false
        , algid: 3, showid: 0, showindex: 0
    },
    {
        indexid: 58,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 66,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 74,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 82,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 90,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 98,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 106,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 114,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 43,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 51,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 59,
        indextype: "f2l", isname: false
        , algid: 1, showid: 0, showindex: 0
    },
    {
        indexid: 67,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 75,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 83,
        indextype: "f2l", isname: false
        , algid: 2, showid: 0, showindex: 0
    },
    {
        indexid: 91,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 99,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 107,
        indextype: "f2l", isname: false
        , algid: 1, showid: 0, showindex: 0
    },
    {
        indexid: 115,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 44,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 52,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 60,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 68,
        indextype: "f2l", isname: false
        , algid: 4, showid: 0, showindex: 0
    },
    {
        indexid: 76,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 84,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 92,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 100,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 108,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 116,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 45,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 53,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 61,
        indextype: "f2l", isname: false
        , algid: 1, showid: 0, showindex: 0
    },
    {
        indexid: 69,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 77,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 85,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 93,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 101,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 109,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 117,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 46,
        indextype: "f2l", isname: false
        , algid: 2, showid: 0, showindex: 0
    },
    {
        indexid: 54,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 62,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 70,
        indextype: "f2l", isname: false
        , algid: 3, showid: 0, showindex: 0
    },
    {
        indexid: 78,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 86,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 94,
        indextype: "f2l", isname: false
        , algid: 1, showid: 0, showindex: 0
    },
    {
        indexid: 102,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 110,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 118,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }],
    [{
        indexid: 47,
        indextype: "f2l", isname: false
        , algid: 1, showid: 0, showindex: 0
    },
    {
        indexid: 55,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 63,
        indextype: "f2l", isname: false
        , algid: 3, showid: 0, showindex: 0
    },
    {
        indexid: 71,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 79,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 87,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 95,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 103,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 111,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    },
    {
        indexid: 119,
        indextype: "f2l", isname: false
        , algid: 0, showid: 0, showindex: 0
    }]]
		var showtype = 0
		var styletype = 2
		var sun = ["压", "提", "压再", "提再", "上", "下", "上再", "下再", "勾", "回", "勾再", "回再", "左", "右", "左再", "右再", "底", "顶", "底再", "顶再", "拨", "旋", "拨再", "旋再", "推", "拉", "推再", "拉再", "转", "翻", "转再", "翻再", "顺", "逆", "顺再", "逆再"]
		var xsun = ["F", "'F", "FA", "'FA", "R", "'R", "RA", "'RA", "U", "'U", "UA", "'UA", "B", "'B", "BA", "'BA", "L", "'L", "LA", "'LA", "D", "'D", "DA", "'DA", "x", "'x", "xA", "'xA", "y", "'y", "yA", "'yA", "z", "'z", "zA", "'zA"]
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
	/* created() {
		this.getData()
	}, */
	methods: {
		getf2lImgUrl(prefix) {
			if (Number(prefix) < 41) {
				return require(`@/assets/egsvg/cll${prefix}.svg`);
			} else if (Number(prefix) < 81 && Number(prefix) > 40) {
				return require(`@/assets/egsvg/eg1${Number(prefix) - 40}.svg`);
			} else if (Number(prefix) < 121 && Number(prefix) > 80) {
				return require(`@/assets/egsvg/eg2${Number(prefix) - 80}.svg`);
			}
		},
		getClass(prefix) {
			if (Number(prefix) < 41) {
				return "btd bblack";
			} else if (Number(prefix) < 81 && Number(prefix) > 40) {
				return "btd bblue";
			} else if (Number(prefix) < 121 && Number(prefix) > 80) {
				return "btd bgreen";
			}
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
			return require(`@/assets/cube2/${name}.png`);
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
	src: url("../assets/han.ttf") format("truetype");
	/* chrome、firefox、opera、Safari, Android, iOS 4.2+ */
	font-style: normal;
	font-weight: normal;
}

body {
	margin: 0 auto;
}

.s {
	font-family: "ss";
	font-size: 1.1em;
}

.ts {
	font-family: "ss";
}

.bblack{
	border-color: black !important;
}

.bblue {
	border-color: blue !important;
}

.bgreen {
	border-color: green !important;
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

.imglogo{
	height: 100px;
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

.l {
	text-align: left !important;
	padding-left: 0.5em;
	padding-right: 0.5em;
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
</style>
