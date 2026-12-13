// AB-731（Microsoft Certified: AI Transformation Leader）学習問題集 問題データ。
// Microsoft公式の練習アセスメント（日本語版・英語版のスクリーンショット）をもとに作成しました。
// 英語版の問題は日本語に翻訳し、日本語版の読みにくい機械翻訳調の表現は意味を変えない範囲で書き直しています。
// 一部のドラッグ&ドロップ（組み合わせ）形式の設問は、通常の選択式問題として作り直しています。
const QUESTIONS = [
  {
    "id": 1,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社は、顧客の入力と製品データに基づいてマーケティング用の電子メールを自動的に下書きしたいと考えています。どの種類のモデルが必要ですか。",
    "options": [
      { "letter": "A", "text": "新しいコンテンツを生成する生成AIモデル", "isCorrect": true },
      { "letter": "B", "text": "顧客の行動を予測する予測モデル", "isCorrect": false },
      { "letter": "C", "text": "顧客セグメントを分類する統計モデル", "isCorrect": false },
      { "letter": "D", "text": "定義済みの決定ロジックに従うルールベースのシステム", "isCorrect": false }
    ],
    "explanation": "入力に基づいて新しいマーケティングコンテンツを生成するには、生成AIモデルが必要です。予測モデルと分類モデルはデータの分析・予測を行うだけであり、ルールベースのシステムは新しいコンテンツを生成するのではなく、定義済みのロジックに従うだけです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 2,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある小売企業は、製品やポリシーに関するオープンエンドな顧客からの質問を数多く受け取っています。社内データに基づいて、わかりやすく正確な返信をすばやく下書きできるソリューションが必要です。目標を達成するのに最適なアプローチはどれですか。複数の選択肢が目標を達成する可能性がありますが、最も適切な回答を選んでください。",
    "options": [
      { "letter": "A", "text": "会社の製品とポリシーのデータに基づいて回答する生成AIエージェント", "isCorrect": true },
      { "letter": "B", "text": "カテゴリ別に顧客の問い合わせをラベル付けする機械学習の分類モデル", "isCorrect": false },
      { "letter": "C", "text": "定義済みのFAQ応答に問い合わせを振り分けるルールベースの決定木", "isCorrect": false },
      { "letter": "D", "text": "顧客の問い合わせ傾向を表示する従来型の分析ダッシュボード", "isCorrect": false }
    ],
    "explanation": "社内データに基づく生成AIエージェントは、オープンエンドな質問に対して文脈に応じた自然な言葉で回答を生成できるため、最も適切なソリューションです。分類モデルは問い合わせを分類するだけで回答は生成せず、ルールベースの決定木は定義済みの選択肢への振り分けに限られ、分析ダッシュボードは回答ではなく傾向に関する情報を示すだけです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 3,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社は、業務を改善するためにAIテクノロジを評価しています。ビジネスリーダーから、生成AIと従来の予測型AIシステムの違いについて質問されました。生成AIを最も正確に説明しているのはどれですか。",
    "options": [
      { "letter": "A", "text": "生成AIは、統計的なばらつきを検出することでデータセット内の異常を見つけ出す。", "isCorrect": false },
      { "letter": "B", "text": "生成AIは、ラベル付けされた学習データに基づいて入力データを定義済みのカテゴリに分類する。", "isCorrect": false },
      { "letter": "C", "text": "生成AIは過去のデータを分析し、新しいコンテンツを作らずに将来の結果を予測する。", "isCorrect": false },
      { "letter": "D", "text": "生成AIは、データから学習したパターンに基づいて、テキストや画像、コードなどの新しいコンテンツを作り出す。", "isCorrect": true }
    ],
    "explanation": "生成AIは、大規模なデータセットからパターンを学習し、新しい出力を生成することで、テキストや画像、コードなどの新しいコンテンツを作り出します。予測モデルは過去のデータに基づく結果の予測に、分類モデルは定義済みカテゴリへの入力の割り当てに、異常検知システムは新しいコンテンツを生成するのではなく異常なパターンの検出に、それぞれ焦点を当てています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 4,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "応答を生成する前に、取得拡張生成（RAG）を使って社内外のナレッジソースから情報を取得するAIアシスタントがあります。RAGのプロセスのうち、どの手順が、事実に基づかない回答（ハルシネーション）のリスクを主に軽減しますか。",
    "options": [
      { "letter": "A", "text": "信頼できるナレッジソースからコンテンツを取得する", "isCorrect": true },
      { "letter": "B", "text": "クエリを書き換えて検索の関連性を高める", "isCorrect": false },
      { "letter": "C", "text": "基盤モデルを使って応答を生成する", "isCorrect": false },
      { "letter": "D", "text": "安全性とガバナンスの検証を行う", "isCorrect": false }
    ],
    "explanation": "信頼できるナレッジソースからコンテンツを取得すると、クエリの時点で取得された関連性の高い正規の情報にモデルの応答が基づくようになるため、事実に基づかない回答が作られるリスクが軽減されます。クエリの書き換えは検索の精度を高めますが、ハルシネーションを直接防ぐものではありません。応答の生成自体は、利用可能な入力に基づいて行われるだけです。安全性とガバナンスの検証は、事実としての正しさを確保するのではなく、コンプライアンスポリシーを適用するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 5,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Microsoft 365 Copilotを使って、複数のシステムと依存関係が絡み合った複雑なビジネスシナリオを分析しようとしています。プロンプトの有効性を高めるには、どうすればよいですか。",
    "options": [
      { "letter": "A", "text": "プロンプトを1つの文に限定する。", "isCorrect": false },
      { "letter": "B", "text": "基盤モデルの温度（temperature）を上げる。", "isCorrect": false },
      { "letter": "C", "text": "シナリオの概要だけを伝える。", "isCorrect": false },
      { "letter": "D", "text": "シナリオを、明確に定義した小さな手順に分割する。", "isCorrect": true }
    ],
    "explanation": "シナリオをより小さく明確に定義された手順に分割すると、構造化された具体的な入力によってあいまいさが減り、複雑な推論の過程でモデルを適切に導けるため、プロンプトの有効性が高まります。温度を上げると、明確さではなく応答の創造性に影響します。概要だけを伝えると出力が不十分になりやすく、プロンプトを1つの文に限定すると必要な文脈が失われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 6,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社では、Microsoft 365テナントに保存されているドキュメントや電子メールを使って、会議の要約、Microsoft Teamsでの会話の要約、質問への回答を行えるAIソリューションを開発しています。既存のMicrosoft Entra IDのアクセス許可を尊重しつつ、組織固有のデータを使うソリューションを推奨する必要があります。何を推奨すればよいですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365 Copilot", "isCorrect": true },
      { "letter": "B", "text": "Microsoft Copilot Chat", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Copilot Studio", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Security Copilot", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、Microsoft Entra IDのアクセス許可を尊重しながら、Teamsでの会話、電子メール、ドキュメントといったMicrosoft 365データに組み込みで基づいた応答を提供します。Copilot ChatはMicrosoft 365データ全体にわたる完全な企業向けの基盤を提供するものではなく、Copilot Studioはカスタムエージェントを構築するためのもので、それ自体はMicrosoft 365に根ざした標準的な体験を提供しません。Security Copilotはセキュリティに特化したシナリオ向けに設計されています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 7,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社は、顧客からのフィードバックを要約するAIソリューションを開発しています。会社はグローバルに事業を展開しているにもかかわらず、学習データは主に1つの地域からのフィードバックで構成されています。ソリューションを展開したあと、要約に他の地域の懸念が反映されていないとユーザーから報告がありました。この問題の主な原因は何ですか。",
    "options": [
      { "letter": "A", "text": "モデルに、より大きなトークン上限が必要である。", "isCorrect": false },
      { "letter": "B", "text": "モデルに対するプロンプトエンジニアリングのガイダンスが十分でない。", "isCorrect": false },
      { "letter": "C", "text": "このソリューションは取得拡張生成（RAG）を使用している。", "isCorrect": false },
      { "letter": "D", "text": "学習データが顧客ベース全体を代表していない。", "isCorrect": true }
    ],
    "explanation": "学習データは1つの地域に偏っているため、顧客ベース全体を代表しておらず、出力に偏りが生じて他の地域での精度が下がる可能性があります。プロンプトエンジニアリングは入力の明確さには影響しますが、データセットの偏りを修正するものではありません。トークン上限は出力の長さに影響するだけでデータの代表性には関係がなく、RAGが対処するのはグラウンディング（根拠付け）であって学習データの多様性ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 8,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "社内のポリシーや手順に基づいて応答を生成するMicrosoft 365 Copilotソリューションの開発を計画しています。経営層は、応答には承認済みの会社コンテンツのみを反映させ、かつモデルを再学習させることなく常に最新の状態を保てることを求めています。この要件を満たすソリューションを推奨する必要があります。何を推奨すればよいですか。",
    "options": [
      { "letter": "A", "text": "より大規模な事前学習済みの基盤モデル", "isCorrect": false },
      { "letter": "B", "text": "従業員向けのプロンプトエンジニアリングガイド", "isCorrect": false },
      { "letter": "C", "text": "会社のドキュメントで微調整（ファインチューニング）した言語モデル", "isCorrect": false },
      { "letter": "D", "text": "クエリ時点で承認済みのコンテンツを取得するグラウンディング（根拠付け）ソリューション", "isCorrect": true }
    ],
    "explanation": "クエリ時点で承認済みのコンテンツを取得するグラウンディングソリューションを使えば、モデル自体を変更することなく、常に最新の信頼できる組織データに基づいた応答を実現できます。モデルを微調整しても、内容が自動的に最新の状態に保たれるとは限りません。より大規模な事前学習済みモデルには会社固有の情報は組み込まれておらず、プロンプトエンジニアリングは入力の明確さを高めるだけで、承認済みデータへの根拠付けを保証するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 9,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "会社は、少人数のユーザーグループにMicrosoft 365 Copilotを展開する予定です。セキュリティチームは、ユーザーのサインインを厳格に保護し、コンプライアンスのためにユーザーおよび管理者のアクティビティを追跡できるようにする必要があります。実装すべき2つのセキュリティ対策はどれですか。それぞれの正解は、解決策の一部を示しています。",
    "options": [
      { "letter": "A", "text": "ゲストユーザーにCopilotライセンスを割り当てる。", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Purviewで統合監査ログを有効にする。", "isCorrect": true },
      { "letter": "C", "text": "すべてのユーザーに対して多要素認証（MFA）を有効にする。", "isCorrect": true },
      { "letter": "D", "text": "Microsoft 365 AppsをSemi-Annual Enterpriseチャネルに移行する。", "isCorrect": false }
    ],
    "explanation": "MFAを有効にすると、サインイン時に追加の確認を求めることでID保護が強化され、不正アクセスのリスクが下がります。統合監査ログを有効にすると、コンプライアンスや調査のためにユーザーと管理者の操作が記録され、追跡できるようになります。ゲストユーザーへのライセンス割り当ては認証や監視の要件に応えるものではなく、更新チャネルの切り替えはセキュリティ管理やコンプライアンス追跡とは関係ありません。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 10,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社はMicrosoft 365 Copilotを展開しています。セキュリティ担当のリーダーが、外部ドキュメントに埋め込まれたプロンプトインジェクション攻撃について懸念を示しています。このリスクを軽減するために最も重要なコントロールは何ですか。",
    "options": [
      { "letter": "A", "text": "最小特権アクセスとデータ保護ポリシーの適用", "isCorrect": true },
      { "letter": "B", "text": "Copilotの応答における最大トークン数の上限を増やす", "isCorrect": false },
      { "letter": "C", "text": "Copilotの応答を短い要約に制限する", "isCorrect": false },
      { "letter": "D", "text": "より詳細なプロンプトの書き方についてユーザー向けトレーニングを行う", "isCorrect": false }
    ],
    "explanation": "最小特権アクセスとデータ保護ポリシーを適用すると、安全なAIの原則に沿って、Copilotがアクセス・公開できるデータを制限できるため、プロンプトインジェクション攻撃が及ぼす影響を抑えられます。トークン数の上限を増やしても応答の長さに影響するだけでセキュリティには関係なく、要約の長さを制限してもインジェクションのリスク自体は防げません。プロンプトの書き方を改善しても、根本のアクセス制御やデータ保護の対策にはなりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 11,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社は、顧客の過去データに基づいて学習させたAzure AIソリューションを展開する予定です。レビューの中で、学習データの大半が特定の1つの顧客セグメントから得られたものであり、他のセグメントは十分に反映されていないことがわかりました。展開前に、想定されるリスクを評価する必要があります。主なリスクは何ですか。",
    "options": [
      { "letter": "A", "text": "データセットが不完全なため、モデルが教師なし学習に切り替わってしまう。", "isCorrect": false },
      { "letter": "B", "text": "このAIソリューションは、推論時に必要な計算リソースが少なくなる。", "isCorrect": false },
      { "letter": "C", "text": "このAIソリューションは、追加のデータがなくても時間の経過とともに予測を自動的に調整し直す。", "isCorrect": false },
      { "letter": "D", "text": "このAIソリューションは、すべての顧客セグメントにうまく一般化されない応答を生成する可能性がある。", "isCorrect": true }
    ],
    "explanation": "学習データが特定の顧客セグメントに偏っている場合、十分に反映されていないグループに対してモデルが適切に機能せず、より広い母集団全体での精度や公平性が低下するおそれがあります。AIシステムは、代表性のあるデータがなければ性能を自動的に調整し直すことはありません。計算リソースの必要量は、データセットの代表性とは無関係です。また、データセットが不完全だからといって、教師ありモデルが教師なしモデルに変わることもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 12,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "人事に関する質問に答えるため、Microsoft Teamsで使う生成AIアシスタントを計画しています。承認済みのポリシーは、Microsoft SharePoint Onlineやサードパーティのプラットフォームなど、複数の社内システムに保存されています。応答は承認済みのコンテンツのみに基づき、出典を明示し、データを別の場所に複製することなく既存のシステムをそのまま使う必要があります。何を推奨すればよいですか。",
    "options": [
      { "letter": "A", "text": "人事に関する質問を分類する予測モデルを構築する。", "isCorrect": false },
      { "letter": "B", "text": "Webベースの応答を使って、社内コンテンツを補完する。", "isCorrect": false },
      { "letter": "C", "text": "人事のドキュメントとチケットデータを使って生成AIモデルを微調整する。", "isCorrect": false },
      { "letter": "D", "text": "承認済みのソースに基づいた応答を得るために、取得拡張生成（RAG）を使用する。", "isCorrect": true }
    ],
    "explanation": "RAGを使うと、アシスタントはクエリの時点で承認済みのソースから最新のコンテンツを取得し、データを複製することなく出典付きの応答を生成できます。微調整では、リアルタイムの更新や出典の管理は保証されません。Webへの接地では承認されていない外部コンテンツが入り込んでしまい、予測分類モデルを構築しても根拠のある回答は得られません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 13,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "社内には、大規模言語モデル（LLM）ベースのエージェントを使って従業員からのポリシーに関する質問に答える社内サポートポータルがあります。ポリシードキュメントはMicrosoft SharePoint Onlineに保存されており、毎週更新されます。応答には正確な出典を明示し、24時間以内に更新内容を反映させる必要があります。このエージェントは、承認済みのポリシードキュメントに含まれていない内容を応答に含めてしまうことがあります。回答が最新の承認済みコンテンツに基づいて作成され、検証可能な出典が含まれるようにする必要があります。何をすべきですか。",
    "options": [
      { "letter": "A", "text": "取得拡張生成（RAG）を実装する。", "isCorrect": true },
      { "letter": "B", "text": "モデルの温度（temperature）を上げて、より多様な応答を生成させる。", "isCorrect": false },
      { "letter": "C", "text": "Webベースのチャット体験を使って、パブリックなインターネット上のソースを検索させる。", "isCorrect": false },
      { "letter": "D", "text": "SharePoint上のポリシードキュメントを使って、生成AIモデルを毎週微調整する。", "isCorrect": false }
    ],
    "explanation": "RAGを使うと、モデルはクエリの時点で最新のSharePointコンテンツを取得し、出典ドキュメントの引用に対応できるため、ハルシネーションを減らしつつ、モデルを再学習させることなく検証可能な出典を提示できます。微調整では、リアルタイムの更新や出典の正確性は保証されません。温度を上げると、根拠付けではなく応答のばらつきに影響します。パブリックなWeb検索を使うと、承認されていないポリシードキュメント以外の情報源が混ざってしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 14,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたは、Microsoft 365 Copilotが従業員に正確な人事ポリシー情報を提供できるようにする責任を負っています。承認済みの人事ポリシーはMicrosoft SharePoint Onlineに保存されており、追加の人事コンテンツはサードパーティのシステムにあります。従業員からは、Copilotの応答に古いポリシーや未承認のポリシーの詳細が含まれることがあると報告がありました。人事に関する応答は承認済みのソースのみに基づき、各ユーザーの既存のアクセス許可を尊重する必要があります。プロンプトのたびに、Copilotが関連する承認済みの人事コンテンツを確実に取得できるようにする必要があります。何を推奨すればよいですか。",
    "options": [
      { "letter": "A", "text": "すべての人事ポリシードキュメントを使って基盤モデルを微調整する。", "isCorrect": false },
      { "letter": "B", "text": "人事関連の質問について、Copilotがパブリックなウェブコンテンツを参照できるようにする。", "isCorrect": false },
      { "letter": "C", "text": "Microsoft PurviewでCopilotのやり取りの保持期間を延ばす。", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilotのコネクタを使って、外部の人事システムを統合する。", "isCorrect": true }
    ],
    "explanation": "Microsoft Graphコネクタを使って外部の人事システムを統合すると、Copilotは既存のユーザーのアクセス許可を踏まえつつ、クエリの時点で承認済みの人事コンテンツを取得できるようになり、根拠があり、かつアクセス許可に沿った応答が可能になります。パブリックなウェブコンテンツを許可すると、承認済みのポリシーと食い違うソースが混ざってしまいます。モデルを微調整しても、最新ドキュメントのリアルタイムな取得やアクセス制御の適用はできません。保持期間を延ばしても、応答の正確さや根拠が向上するわけではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 15,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "生成AIソリューションを使って、複数の部門にまたがる従業員向けのポリシー概要を作成しています。一部の応答には、元のソース資料に含まれていない、作り話のような詳細が含まれてしまいます。こうした内容が作られてしまう可能性を減らすには、どのプロンプトエンジニアリングの手法を使うべきですか。",
    "options": [
      { "letter": "A", "text": "プロンプトを書くときに、より堅い言葉遣いを使う。", "isCorrect": false },
      { "letter": "B", "text": "モデルに複数パターンの要約を生成するよう求める。", "isCorrect": false },
      { "letter": "C", "text": "モデルに、できるだけ詳細な応答を提供するよう依頼する。", "isCorrect": false },
      { "letter": "D", "text": "モデルに対して、指定したソースの内容のみに基づいて応答するよう指示する。", "isCorrect": true }
    ],
    "explanation": "指定したソースの内容のみに基づいて応答するようモデルに指示すると、出力が制限され、指定された資料に応答が根拠付けられるため、事実に基づかない情報が作られる可能性を減らせます。詳細を求めると冗長にはなりますが、根拠のない内容を防ぐわけではありません。複数パターンを生成させても、信頼性ではなく出力の量が増えるだけです。堅い言葉遣いは文体に影響するだけで、事実の正しさには影響しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 16,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたは機械学習ソリューションの展開を主導しています。モデルはすでに本番環境にデプロイされています。顧客の行動が変化していく中でも、このソリューションが正確な結果を提供し続けられるようにする必要があります。どの活動を優先すべきですか。",
    "options": [
      { "letter": "A", "text": "モデルの性能を継続的に監視し、必要に応じてモデルを再学習する。", "isCorrect": true },
      { "letter": "B", "text": "予測された解約セグメントに合わせて、マーケティングキャンペーンのメッセージを定義する。", "isCorrect": false },
      { "letter": "C", "text": "モデルの出力にアクセスできるユーザーの数を増やす。", "isCorrect": false },
      { "letter": "D", "text": "モデルの性能を評価しないまま、元の学習データセットのサイズを大きくする。", "isCorrect": false }
    ],
    "explanation": "モデルの性能を継続的に監視し、必要に応じて再学習することは、機械学習のライフサイクルにおける継続的な管理・最適化のフェーズにあたり、データのパターンが変化してもモデルの精度を維持できます。マーケティングメッセージの定義は、モデル自体を維持するのではなく、モデルから得られた知見を使う下流の業務活動です。ユーザーアクセスを広げると利用は増えますが、時間の経過に伴うモデルの精度向上には対応しません。性能を評価しないまま元のデータセットを大きくしても、展開済みのモデルが引き続き有効である保証にはならず、体系立ったライフサイクル活動とはいえません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 17,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある企業は、カスタマーサポートの会話記録を処理するAIソリューションが、Microsoftの責任あるAIの原則に適合し、機密性の高い個人データに関わるリスクを軽減できるようにする必要があります。会社は何をすべきですか。",
    "options": [
      { "letter": "A", "text": "シニアマネージャーへのレポートのアクセスを制限する。", "isCorrect": false },
      { "letter": "B", "text": "データセットを拡張し、追加の過去の会話記録を含める。", "isCorrect": false },
      { "letter": "C", "text": "AIシステムがどのように分析結果を生成するかを説明するドキュメントを公開する。", "isCorrect": false },
      { "letter": "D", "text": "個人データの保持期間を制限し、必要な情報のみを保持する。", "isCorrect": true }
    ],
    "explanation": "個人データの保持期間を制限し、必要な情報のみを保持することは、情報漏えいのリスクを下げることにつながり、責任あるAIにおけるプライバシーとセキュリティの原則に合致します。データセットを拡張すると、保持に関するリスクはむしろ高まります。ドキュメントの公開は透明性には役立ちますが、データ保護そのものには対応しません。レポートへのアクセスを制限しても、可視性は制限されるものの、データ自体の保持期間が短くなるわけではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 18,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "顧客の購入履歴に基づいてパーソナライズされた製品のおすすめを生成するAIサービスを展開しています。展開前に、責任あるAIの原則を適用する理由を説明する必要があります。指定すべき2つの説明はどれですか。それぞれの正解は、解決策の一部を示しています。",
    "options": [
      { "letter": "A", "text": "継続的な人間による監視の必要性をなくす。", "isCorrect": false },
      { "letter": "B", "text": "顧客データの利用方法に関する透明性を支える。", "isCorrect": true },
      { "letter": "C", "text": "ガバナンスの管理を取り除いて自動化を進める。", "isCorrect": false },
      { "letter": "D", "text": "コンプライアンスの責任をすべてMicrosoftに移す。", "isCorrect": false },
      { "letter": "E", "text": "顧客の信頼を損なう可能性のある偏ったおすすめを防ぐ。", "isCorrect": true }
    ],
    "explanation": "顧客の信頼を損なう可能性のある偏ったおすすめを防ぐことは、責任あるAIにおける公平性の重要性を反映しています。顧客データの利用方法について透明性を支えることは、責任あるAIが重視するオープン性や信頼の確保と一致します。人間による監視をなくすことは説明責任の要件と矛盾します。組織はAIの利用に対して引き続き責任を負うため、コンプライアンスの責任をMicrosoftに移すという考え方は誤りです。ガバナンスの管理なしに自動化を進めることは、責任あるAIの基準と相容れません。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 19,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある会社は、産業機器を扱う現場の技術者向けに、自動でメンテナンス手順を生成するAIソリューションを展開しています。展開前に、このソリューションがMicrosoftの責任あるAIの原則に沿っていることを、リーダーとして確認する必要があります。不正確または安全でない指示によって、業務の中断やけがが起きるリスクを軽減する必要があります。何を優先すべきですか。",
    "options": [
      { "letter": "A", "text": "モデルがアクセスできる過去のメンテナンスログの範囲をすべて拡大する。", "isCorrect": false },
      { "letter": "B", "text": "自動生成される指示のスピードを上げる。", "isCorrect": false },
      { "letter": "C", "text": "AIシステムがどのように提案を生成しているかについて、外部への可視性を制限する。", "isCorrect": false },
      { "letter": "D", "text": "出力の検証とセーフガードの実装を行う。", "isCorrect": true }
    ],
    "explanation": "安全でない応答を検出・防止するために出力の検証とセーフガードを実装することは、有害で不正確なガイダンスのリスクを下げるという点で、責任あるAIにおける信頼性と安全性の原則に沿っています。過去のログへのアクセスを広げると文脈は改善するかもしれませんが、安全性の管理は保証されません。生成スピードを上げても信頼性に関するリスクには対応できません。可視性を制限すると透明性が下がるだけで、安全でない出力を減らすことにはつながりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 20,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "大規模な顧客向けコミュニケーションを生成するAIソリューションを展開する予定です。経営層は、展開前にMicrosoftの責任あるAIの原則を組み込むことの、ビジネス上の重要性を理解したいと考えています。展開前に責任あるAIの原則を適用する理由を説明する必要があります。何を説明すべきですか。",
    "options": [
      { "letter": "A", "text": "自動化された意思決定のスピードが上がる。", "isCorrect": false },
      { "letter": "B", "text": "AIの成果に対する説明責任をMicrosoftに移す。", "isCorrect": false },
      { "letter": "C", "text": "有害で偏った、またはコンプライアンスに反する出力のリスクを軽減する。", "isCorrect": true },
      { "letter": "D", "text": "AIが生成したコンテンツに対する人間によるレビューが不要になり、コストが削減される。", "isCorrect": false }
    ],
    "explanation": "有害で偏った、あるいはコンプライアンスに反する出力のリスクを軽減することは、顧客の保護や信頼の維持、組織のリスク管理における責任あるAIの重要性を反映しています。責任あるAIは人間による監視の必要性をなくすものではなく、主に自動化のスピードを上げることを目的としたものでもありません。AIの成果に対する説明責任は組織に残り続け、Microsoftに移されることはありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 21,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Azure OpenAI上に構築されたカスタマーサポートエージェントを展開しています。このエージェントはCRMのチケットを更新します。パイロット期間中、エージェントが承認された範囲を超えたアクションを実行してしまうことがありました。会社としては、ID（アイデンティティ）に基づくアクセス制御、自動化されたアクションの追跡可能性、そしてリスクの高い事象が起きた際に介入できるセーフガードが必要です。Microsoftの責任あるAIガバナンスの基準に、この展開を合わせる必要があります。何を実装すべきですか。",
    "options": [
      { "letter": "A", "text": "チケットの変更内容を定期的に手動でレビューする、一元化された監視体制", "isCorrect": false },
      { "letter": "B", "text": "学習データを拡張し、地域間での応答精度を高める", "isCorrect": false },
      { "letter": "C", "text": "組織のIDと統合されたロールベースのアクセス制御（RBAC）と、影響の大きいアクションに対する制御された介入", "isCorrect": true },
      { "letter": "D", "text": "ベンダーが提供する安全フィルタリング（社内の追加のガバナンス管理なし）", "isCorrect": false }
    ],
    "explanation": "組織のIDと統合され、影響の大きいアクションに対して制御された介入を行えるようにすることで、最小権限のアクセス、説明責任、そして安全でない動作を止められる仕組みが確保され、責任あるAIガバナンスの基準に合致します。一元化された監視だけでは、承認されていないアクションの発生を防いだり、最小権限を徹底したりすることはできません。学習データの拡張はモデルの性能向上には役立ちますが、ガバナンスの管理には対応しません。ベンダー提供の安全対策のみに頼ることは、監視とリスク管理を共同で担うという責任あるAIの考え方を満たしません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 22,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "組織全体でAIソリューションをどのように評価・承認・監視するかを定めるAIガバナンスフレームワークを策定しています。経営層からは、部門横断的な監視と、Microsoftの責任あるAIの原則との整合性が求められています。一貫したポリシーの適用とリスク管理を保証するガバナンス管理を確立する必要があります。何を実装すべきですか。",
    "options": [
      { "letter": "A", "text": "すべてのAI監視の責任をMicrosoftに移すベンダー契約", "isCorrect": false },
      { "letter": "B", "text": "ビジネス、法務、コンプライアンス、IT部門の代表者を含むAI協議会", "isCorrect": true },
      { "letter": "C", "text": "各部門が個別にAIソリューションを承認できるようにするAIセンターオブエクセレンス（AI CoE）のポリシー", "isCorrect": false },
      { "letter": "D", "text": "IT部門だけにAI関連の意思決定のレビューを委ね、レビュープロセスを効率化するという要件", "isCorrect": false }
    ],
    "explanation": "ビジネス、法務、コンプライアンス、IT部門の代表者を含むAI協議会は、体系立った監視、部門をまたいだ説明責任、そして責任あるAIガバナンスポリシーの一貫した運用を支えます。各部門が個別にAIソリューションを承認できるようにすると、ガバナンスが分断されてリスクが高まります。監視をIT部門だけに限定すると、法的・倫理的・ビジネス上の考慮事項に対応できません。監視をベンダーに委ねても、組織のAIガバナンスに対する責任がなくなるわけではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 23,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。効果的なAIガバナンスには、明確に定義されたポリシー、監視の仕組み、そして（　　）が必要です。",
    "options": [
      { "letter": "A", "text": "ビジネス、法務、技術の関係者にまたがる部門横断的な説明責任", "isCorrect": true },
      { "letter": "B", "text": "IT部門による排他的な所有権", "isCorrect": false },
      { "letter": "C", "text": "AI支援による意思決定から人間の関与を排除すること", "isCorrect": false },
      { "letter": "D", "text": "ベンダーが提供するコンプライアンス保証への全面的な依存", "isCorrect": false }
    ],
    "explanation": "効果的なAIガバナンスには、リスクを管理し、責任あるAIの利用を確保するための共同の監視体制、明確な役割分担、組織的な連携が必要であるため、ビジネス・法務・技術の関係者にまたがる部門横断的な説明責任が不可欠です。人間の関与を排除することは、責任あるAIにおける監視の考え方と矛盾します。IT部門だけの排他的な所有権では、企業全体に関わるリスクやポリシー上の考慮事項に対応できません。ベンダーのコンプライアンスだけに頼っても、ガバナンスや説明責任に対する組織の責任はなくなりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 24,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "顧客向けの製品に関するおすすめを生成するAIソリューションの展開を主導しています。経営層からは、AIガバナンスフレームワークがMicrosoftの責任あるAIの原則と整合していることが求められています。偏った出力のリスクを軽減し、AIがどのように使われているかを顧客が理解できるようにするガバナンス管理を確立する必要があります。優先すべき2つの原則はどれですか。それぞれの正解は、解決策の一部を示しています。",
    "options": [
      { "letter": "A", "text": "説明責任（アカウンタビリティ）", "isCorrect": false },
      { "letter": "B", "text": "公平性", "isCorrect": true },
      { "letter": "C", "text": "信頼性", "isCorrect": false },
      { "letter": "D", "text": "安全性", "isCorrect": false },
      { "letter": "E", "text": "透明性", "isCorrect": true }
    ],
    "explanation": "差別的・偏った製品のおすすめを防ぐためには偏りへの対処が欠かせないため、ガバナンスのポリシーには公平性が必要です。AIがどのように使われているかを顧客が理解できるようにするには、透明性が必要です。説明責任も責任あるAIの原則の一つですが、このシナリオで直接的に偏りを軽減したり開示を確保したりするものではなく、結果に対する責任の所在を定めることに重きを置いています。信頼性は信頼できるAIソリューションを構築するための柱であり、安全性はAIを安全に展開・利用するための柱です。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 25,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社は、すべての従業員にMicrosoft 365 Copilotの利用を拡大する予定です。準備状況のレビューの中で、関係者から、Microsoft SharePoint OnlineやOneDriveに保存されているファイルに基づいてCopilotが応答を生成できるのかという質問がありました。Copilotは、ユーザーがアクセスできるコンテンツをどのように判断しますか。",
    "options": [
      { "letter": "A", "text": "Copilotは、テナント全体で一般公開されているドキュメントにのみアクセスできる。", "isCorrect": false },
      { "letter": "B", "text": "Copilotでは、参照するドキュメントごとに管理者が手動で承認する必要がある。", "isCorrect": false },
      { "letter": "C", "text": "Copilotは、ユーザーがアクセスを許可されているデータのみに基づいて応答を生成する。", "isCorrect": true },
      { "letter": "D", "text": "Copilotは、ユーザーのアクセス許可にかかわらず、Microsoft 365に保存されているすべての組織データにアクセスできる。", "isCorrect": false }
    ],
    "explanation": "Copilotは、Microsoft Graphに根ざした応答を生成し、既存のMicrosoft 365のアクセス許可を尊重します。つまり、ユーザーがすでに閲覧を許可されているコンテンツにのみアクセスします。すべてのテナントデータにアクセスできるわけではなく、公開ドキュメントだけに限定されるわけでもなく、操作のたびに手動でドキュメントを承認する必要もありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 26,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。Microsoft 365 Copilotのライセンスオプションには、（　　）が含まれます。",
    "options": [
      { "letter": "A", "text": "従量課金制とユーザー単位のサブスクリプションライセンス", "isCorrect": true },
      { "letter": "B", "text": "デバイス単位の永久ライセンスと従量課金制", "isCorrect": false },
      { "letter": "C", "text": "前払いのサーバーライセンスと年間のデバイスサブスクリプション", "isCorrect": false },
      { "letter": "D", "text": "すべてのMicrosoft 365プランに自動的に含まれる利用権", "isCorrect": false }
    ],
    "explanation": "Copilotのライセンスには、ユーザー単位のサブスクリプションライセンスに加え、一部のCopilot利用サービスについては従量課金制の課金モデルが含まれます。デバイス単位の永久ライセンスは提供されておらず、前払いのサーバーライセンスはCopilotには適用されません。また、Copilotの機能がすべてのMicrosoft 365プランに自動的に含まれているわけでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 27,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。AIチャンピオンプログラムは、主に（　　）ために設計されています。",
    "options": [
      { "letter": "A", "text": "AIに関するすべての意思決定をIT部門に一元化する", "isCorrect": false },
      { "letter": "B", "text": "各チームで責任ある効果的なAI利用を促す、ピア（仲間）によるアドボケイトを育てる", "isCorrect": true },
      { "letter": "C", "text": "AIの利用を少数の技術系ユーザーグループに限定する", "isCorrect": false },
      { "letter": "D", "text": "正式なガバナンスやコンプライアンスのプロセスを置き換える", "isCorrect": false }
    ],
    "explanation": "AIチャンピオンプログラムは、責任ある効果的なAI利用を促進し、ベストプラクティスを共有し、部門間のエンゲージメントを高めるピアアドボケイトを育成するためのものです。IT部門にすべての意思決定を一元化すると部門間の関与が弱まり、AI利用を技術系ユーザーに限定すると導入が広がりにくくなり、ガバナンスプロセスの置き換えという位置づけは、監視をなくすのではなく導入を後押しするというチャンピオン本来の目的を誤って捉えたものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 28,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社は、小規模なパイロットグループを超えてMicrosoft 365 Copilotを拡大する準備をしています。経営層は、部門横断的なガバナンス、展開計画、リスク管理を担う一元化されたチームを編成することを決めました。このチームが効果的に機能するための最善のアプローチは何ですか。複数の選択肢が目標を達成する可能性がありますが、最も適切な回答を選んでください。",
    "options": [
      { "letter": "A", "text": "展開を監督するエグゼクティブスポンサーを任命する。", "isCorrect": false },
      { "letter": "B", "text": "四半期ごとに部門間で展開の責任をローテーションする。", "isCorrect": false },
      { "letter": "C", "text": "チームの意思決定の権限と説明責任を明確に定義する。", "isCorrect": true },
      { "letter": "D", "text": "各部門が独自の展開スケジュールとガバナンス手法を管理できるようにする。", "isCorrect": false }
    ],
    "explanation": "意思決定の権限と説明責任を明確に定義することで、一元化されたチームは組織全体でガバナンスをそろえ、リスクを管理し、展開に関する意思決定を一貫して導くことができます。各部門が独自に展開を管理できるようにすると、事業部門間の整合性が下がります。エグゼクティブスポンサーを任命するだけでは十分な運用体制にはならず、責任をローテーションすると継続的な当事者意識や継続性が損なわれます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 29,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "会社は、Microsoft 365 CopilotとCopilotを利用したサービスを、さまざまなユーザーグループに展開する予定です。月額の固定ライセンスを必要とするユーザーもいれば、実際の利用量に応じて課金されるサービスを使うユーザーもいます。要件を満たす2つのライセンスモデルはどれですか。それぞれの正解は、完全な解決策を示しています。",
    "options": [
      { "letter": "A", "text": "永続的なオンプレミスのサーバーライセンス", "isCorrect": false },
      { "letter": "B", "text": "Azure AIサービスの容量に関する前払いのコミットメント", "isCorrect": false },
      { "letter": "C", "text": "Azureサブスクリプションにひも付いた従量課金制の課金モデル", "isCorrect": true },
      { "letter": "D", "text": "対象となるMicrosoft 365ユーザーに割り当てるCopilotアドオンライセンス", "isCorrect": true }
    ],
    "explanation": "Copilotアドオンライセンスは、対象となるMicrosoft 365ユーザーに対して固定の月額サブスクリプションモデルを提供し、Azureサブスクリプションにひも付いた従量課金制の課金モデルは、利用量に応じて課金されるCopilot利用サービスに対応します。Copilotでは永続的なオンプレミスライセンスは利用できず、前払いのAzure AIサービス容量コミットメントは、Copilotのライセンスではなく、Azure AIサービスに対して適用されるものです。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 30,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社は、安定して予測可能な月間利用量を持つ本番環境のワークロードに対して、Azure AIサービスを大規模に展開する予定です。財務部門は、一貫した月額支出と、最小限の課金の変動を求めています。最も適切なサブスクリプションモデルを選ぶ必要があります。何を選ぶべきですか。",
    "options": [
      { "letter": "A", "text": "ユーザー単位のMicrosoft 365ライセンス", "isCorrect": false },
      { "letter": "B", "text": "従量課金制の消費ベースの課金", "isCorrect": false },
      { "letter": "C", "text": "部門ごとに分かれた個別のAzureサブスクリプション", "isCorrect": false },
      { "letter": "D", "text": "Azure AIサービスの前払い容量コミットメント", "isCorrect": true }
    ],
    "explanation": "前払い容量コミットメントは、予測可能な月額コストを実現でき、利用量が安定している本番環境のワークロードに適しています。従量課金制は、柔軟性が必要な変動の大きいワークロードや、試験段階のワークロードに向いています。個別のサブスクリプションを作っても課金の変動そのものは抑えられず、ユーザー単位のMicrosoft 365ライセンスは、Azure AIサービスの消費モデルには当てはまりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 31,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "貴社では、カスタマーサポート向けにMicrosoft Copilot Studioのパイロットを行いつつ、同じAzureサブスクリプションを使って、Microsoft Foundry Modelsから提供される保護されたパートナーモデルを展開する予定です。展開の最中に、このサブスクリプションがパートナーモデルの購入に対して承認されていないという通知を受け取りました。課金モデルを変更することなく、既存のAzureサブスクリプションで両方の取り組みに従量課金制の課金を使う必要があります。何をすべきですか。",
    "options": [
      { "letter": "A", "text": "モデルの展開を前払いのAzure容量に切り替える。", "isCorrect": false },
      { "letter": "B", "text": "AIワークロード専用の新しいAzureサブスクリプションを作成する。", "isCorrect": false },
      { "letter": "C", "text": "既存のAzureサブスクリプションでAzure Marketplaceの購入を有効にする。", "isCorrect": true },
      { "letter": "D", "text": "従量課金制の代わりに、Copilot Studioのメッセージパックを購入する。", "isCorrect": false }
    ],
    "explanation": "既存のサブスクリプションでMarketplaceの購入を有効にすると、Foundry Modelsの保護されたパートナーモデルを従量課金制で展開でき、両方の取り組みを同じサブスクリプション内で利用量ベースの課金として扱えるようになります。新しいサブスクリプションを作成すると、既存のサブスクリプションを使うという要件を満たせず、メッセージパックを購入すると従量課金制ではなくなり、前払い容量への切り替えは承認の問題を解決するのではなく課金モデル自体を変えてしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 32,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社はMicrosoft 365 Copilotを展開しています。初期のパイロットの結果からは、部門によって利用状況にばらつきがあることがわかりました。効果的かつ責任ある利用を広めるために、社内アドボケイトのネットワークを作る必要があります。目標を達成するための最善のアプローチは何ですか。",
    "options": [
      { "letter": "A", "text": "四半期ごとに従業員の間でアドボカシーの役割をローテーションする。", "isCorrect": false },
      { "letter": "B", "text": "明確な役割を割り当てずに、自発的な参加を促す。", "isCorrect": false },
      { "letter": "C", "text": "すべてのガイダンスやコミュニケーションを、IT部門からのみ発信するようにする。", "isCorrect": false },
      { "letter": "D", "text": "ピア同士の支援、フィードバックの収集、実践的な活用事例の共有など、明確な役割を定める。", "isCorrect": true }
    ],
    "explanation": "ピア同士の支援、フィードバックの収集、実践的な活用事例の共有といった明確な役割を定めることで、社内アドボケイトの活動に構造と説明責任が生まれ、一貫した導入と測定可能な効果につながります。役割を割り当てずに自発的な参加を促すだけでは効果が薄く、ITからの発信だけに限定するとピア主導の影響力や広がりが弱まり、役割をローテーションすると継続性や専門性の育成が妨げられがちです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 33,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。Microsoft 365 Copilotの導入時にデータのセキュリティとプライバシーのリスクを軽減するには、組織が（　　）ようにする必要があります。",
    "options": [
      { "letter": "A", "text": "既存のMicrosoft Purviewのデータ損失防止（DLP）ポリシーと機密度ラベルのポリシーが適切に構成されている", "isCorrect": true },
      { "letter": "B", "text": "Microsoft 365 Copilotの利用を役員のみに限定する", "isCorrect": false },
      { "letter": "C", "text": "ネットワークのファイアウォールルールによって外部のAIサービスをブロックする", "isCorrect": false },
      { "letter": "D", "text": "ユーザーがMicrosoft SharePoint OnlineやOneDriveにアクセスできないよう制限する", "isCorrect": false }
    ],
    "explanation": "DLPポリシーと機密度ラベルのポリシーが適切に構成されていることを確認すれば、Copilotが応答を生成する際に、機密情報をどのように分類し共有するかをコントロールできます。Copilotの利用を役員だけに限定しても、データ漏えいのリスクは軽減されません。外部のAIサービスをブロックしても、社内のMicrosoft 365ガバナンスの管理には対応できず、SharePointやOneDriveへのアクセスを制限すると、AIに関するデータ保護には対応しないまま、通常のコラボレーションを妨げてしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 34,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "会社は、Microsoft 365 Copilot Chatの「Copilotによるウェブ検索を許可する」ポリシーを無効にしました。この設定変更によって、どのような影響がありますか。",
    "options": [
      { "letter": "A", "text": "Copilot Chatは、ユーザーからのプロンプトに応答しなくなる。", "isCorrect": false },
      { "letter": "B", "text": "Copilot Chatが、Microsoft 365データにアクセスするためにカスタムコネクタを必要とするようになる。", "isCorrect": false },
      { "letter": "C", "text": "Copilot Chatが、自動的にMicrosoft Graphコネクタの利用に切り替わる。", "isCorrect": false },
      { "letter": "D", "text": "Copilot Chatは、応答を生成する際に組織のMicrosoft 365データのみを使うようになる。", "isCorrect": true }
    ],
    "explanation": "ウェブへのアクセスが無効になっている場合、Copilot Chatは組織のMicrosoft 365データのみに基づいて応答を生成します。プロンプトへの応答自体は引き続き行われ、コネクタやデータソースが自動的に切り替わるわけではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 35,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "会社は、既存のMicrosoft 365環境にMicrosoft 365 Copilotを展開する予定です。セキュリティ担当のリーダーは、AIが生成する応答が、新たなセキュリティの枠組みを新設することなく、現行のガバナンス・コンプライアンス・アクセス制御と整合していることを確認する必要があります。この統合型のアプローチには、どのような利点がありますか。",
    "options": [
      { "letter": "A", "text": "生産性を高めるために、ユーザーのアクセス許可を自動的に引き上げる。", "isCorrect": false },
      { "letter": "B", "text": "既存のMicrosoft 365のアクセスポリシーとコンプライアンスポリシーを組み込みで適用する。", "isCorrect": true },
      { "letter": "C", "text": "Copilotが生成したコンテンツを、テナントの外部に独立して保存する。", "isCorrect": false },
      { "letter": "D", "text": "既定で、組織データとウェブ上のコンテンツの両方に無制限にアクセスできる。", "isCorrect": false }
    ],
    "explanation": "Copilotは、既存のMicrosoft 365のセキュリティ・コンプライアンス・ガバナンスの枠組みの中で動作し、現行のアクセス制御やポリシーを適用します。アクセス許可を引き上げたり、テナントの境界を越えてコンテンツを移動させたり、データへの無制限なアクセスを提供したりすることはありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 36,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "会社は、サポートポータルを利用する社外顧客向けの会話型ソリューションを必要としています。エージェントを設計・テストし、複数のチャネルに公開できる必要があり、テナントのAPIやMicrosoft Power Automateのフローを呼び出せる必要もあります。どのソリューションを使うべきですか。",
    "options": [
      { "letter": "A", "text": "Microsoft Copilot Studio", "isCorrect": true },
      { "letter": "B", "text": "Microsoft Teams内のCopilot", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365 Copilot Chat", "isCorrect": false },
      { "letter": "D", "text": "Microsoft 365 Copilotのエージェントビルダー", "isCorrect": false }
    ],
    "explanation": "Copilot Studioを使うと、作成者は外部のウェブサイトを含む複数のチャネル向けにCopilotを設計・テスト・公開でき、複数ステップにわたるアクションのためにAPIやPower Automateのフローを呼び出すこともできます。Copilot ChatやTeams内のCopilotはエンドユーザー向けの会話体験を提供しますが、複数チャネルへの公開や高度なオーケストレーションには対応していません。エージェントビルダーはCopilotの体験を拡張しますが、ここで必要とされる完全なマルチチャネル展開やワークフロー機能は提供しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 37,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある会社では、従業員が次のことを行えるようにしたいと考えています。Microsoft 365テナントのデータについて質問する。概要や下書きの回答を生成する。ブラウザーやモバイル端末からその体験を利用する。そのうえで、カスタム開発が必要なソリューションの構築は避けたいと考えています。どのCopilot体験を推奨しますか。",
    "options": [
      { "letter": "A", "text": "Microsoft Power Apps内のCopilot", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Power Automate内のCopilot", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365 Copilot Chat", "isCorrect": true },
      { "letter": "D", "text": "Microsoft Copilot Studio", "isCorrect": false }
    ],
    "explanation": "Copilot Chatは、カスタム開発を必要とせずに、Microsoft 365テナントのデータに基づくブラウザーベース・モバイルベースの会話体験を提供します。Power Apps内やPower Automate内のCopilotは、アプリの構築やワークフローの自動化といったシナリオを支援するものです。Copilot Studioは、すぐに使える会話体験を提供するのではなく、カスタムエージェントを構築するためのものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 38,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Microsoft 365 Copilotを支えるMicrosoft Graphの機能はどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365全体にわたる組織内のシグナルや関係性を集約する。", "isCorrect": true },
      { "letter": "B", "text": "組織内の各部門向けにカスタムAIモデルを構築する。", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365全体で、大規模言語モデル（LLM）自体が応答を生成する。", "isCorrect": false },
      { "letter": "D", "text": "組織内の部署ごとに1つのデータベースへすべてのMicrosoft 365ファイルを格納する。", "isCorrect": false }
    ],
    "explanation": "Microsoft Graphは、Microsoft 365の各サービス間のシグナルや関係性を集約し、Copilotが関連するコンテンツを参照できるようにします。カスタムAIモデルを構築したり、LLMによる応答生成そのものを担ったり、Microsoft 365に代わるストレージの仕組みを提供したりするものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 39,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "会社は、次のようなソリューションを展開したいと考えています。Microsoft 365データを使って回答の根拠とする。プラグインやコネクタ、カスタムエージェントを使って拡張できる。複数のMicrosoft 365アプリケーションにまたがる、統合された拡張性の枠組みを提供する。この拡張モデルを支えるCopilot体験を特定する必要があります。どのCopilot体験を選ぶべきですか。",
    "options": [
      { "letter": "A", "text": "Excel内のCopilot機能", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Teams内のCopilot", "isCorrect": false },
      { "letter": "C", "text": "Windows上のCopilot", "isCorrect": false },
      { "letter": "D", "text": "Microsoft 365 Copilot", "isCorrect": true }
    ],
    "explanation": "Microsoft 365 Copilotは、Microsoft 365データを根拠とする統合された拡張性の枠組みを提供し、複数のアプリケーションにまたがってプラグインやコネクタ、カスタムエージェントによる拡張をサポートします。ExcelやTeamsなど個々のアプリ内のCopilotは、そのアプリ固有の機能に限定されます。Windows上のCopilotは、Microsoft 365のワークロード全体にわたる企業向けの拡張性を提供しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 40,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "会社は、次のサポート業務を自動化したいと考えています。ユーザーからの要求を受け付ける。複雑な優先順位ルールを適用する。外部のチケットシステムと連携する。ケースを自動的に割り当て、エスカレーションする。このレベルのオーケストレーションとシステム連携を支える、Microsoft 365 Copilotのエージェント機能を特定する必要があります。何を特定すべきですか。",
    "options": [
      { "letter": "A", "text": "宣言型エージェントの機能", "isCorrect": false },
      { "letter": "B", "text": "カスタムエンジンエージェントの機能", "isCorrect": true },
      { "letter": "C", "text": "Microsoft 365 Copilot Chatの機能", "isCorrect": false },
      { "letter": "D", "text": "Microsoft 365 Copilotのアプリ内アシスタンス機能", "isCorrect": false }
    ],
    "explanation": "カスタムエンジンエージェントの機能は、高度なオーケストレーション、外部システムとの連携、複雑なビジネスルールの実行を支えます。宣言型エージェントは、組み込みのCopilotのオーケストレーションに依存しており、指示ベースのシナリオに向いています。Copilot Chatやアプリ内アシスタンスは会話や生産性の支援を提供しますが、複雑なルールの実行や外部システムの自動化は行いません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 41,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "会社はAIを活用して、次のことを行いたいと考えています。Microsoft 365データに基づいてコンテンツを生成する。外部のCRMシステムのデータを取り込む。最も適切なアプローチを推奨する必要があり、ソリューションには最小限の開発作業しかかけられません。何を推奨すればよいですか。",
    "options": [
      { "letter": "A", "text": "Azure AIサービスを使ってカスタムのAIソリューションを構築する。", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365内でそのまま提供されているMicrosoft 365 Copilotを使う。", "isCorrect": false },
      { "letter": "C", "text": "コネクタやプラグインを使ってMicrosoft 365 Copilotを拡張する。", "isCorrect": true },
      { "letter": "D", "text": "Microsoft Copilot Studioを使って、独立した会話型エージェントを作成する。", "isCorrect": false }
    ],
    "explanation": "コネクタやプラグインを使ってMicrosoft 365 Copilotを拡張すれば、会社は外部のCRMデータを取り込みつつ、引き続きMicrosoft 365データも活用でき、複数のアプリケーションにまたがる統合ポイントが増えることも避けられます。提供されたままの形でCopilotを採用すると、Microsoft 365データには対応できますが、外部システムは取り込めません。Azure AIやAzure OpenAIを使ってカスタムソリューションを構築するのは、必要以上に多くの開発・運用の労力を要します。Copilot Studioで独立した会話型エージェントを作成しても、このシナリオで求められるMicrosoft 365データとの密接な統合は得られません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 42,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Foundry ToolsのAzure Visionを使って、新しいビジネスシナリオを支えようとしています。Azure Visionはどのような機能を提供しますか。",
    "options": [
      { "letter": "A", "text": "無制限のパブリック画像データベース全体にわたる顔認識", "isCorrect": false },
      { "letter": "B", "text": "過去の売上チャートに基づく予測", "isCorrect": false },
      { "letter": "C", "text": "会議の会話記録からのビデオ概要の自動生成", "isCorrect": false },
      { "letter": "D", "text": "視覚的な物体検出と光学式文字認識（OCR）", "isCorrect": true }
    ],
    "explanation": "Azure Visionは、画像を解析して印刷されたテキストを抽出するための、視覚的な物体検出とOCRの機能を提供します。会話記録からのビデオ概要の自動生成には、言語処理や生成の機能が必要です。無制限のパブリック画像データベース全体での顔認識は、企業向けに提供されているオープンな機能ではなく、Azure Visionの設計思想にも合いません。売上チャートからの予測は、ビジョン機能ではなく機械学習・分析系のワークロードです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 43,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "文を正しく補完する回答を選んでください。ドキュメントを比較し、類似性に基づいて関連するコンテンツを見つけ出す必要があるソリューションには、（　　）を使う必要があります。",
    "options": [
      { "letter": "A", "text": "Foundry Tools内のAzure Translator", "isCorrect": false },
      { "letter": "B", "text": "カスタムテキスト分類のREST API", "isCorrect": false },
      { "letter": "C", "text": "埋め込み（エンベディング）モデル", "isCorrect": true },
      { "letter": "D", "text": "音声テキスト変換モデル", "isCorrect": false }
    ],
    "explanation": "埋め込みモデルは、ドキュメントやテキストの類似性を比較できるようにするベクター表現を生成します。Foundry Tools内のAzure Translatorは複数の言語間でドキュメントやテキストを翻訳するためのものです。カスタムテキスト分類のREST APIは、テキストとドキュメントを比較するのではなく、テキストを分類するためのものです。音声テキスト変換モデルは、ドキュメントの類似性を比較するのではなく、音声をテキストに変換するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 44,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "顧客がアップロードした製品画像を解析して、物体を自動的に検出し、潜在的な欠陥を特定する必要があります。Foundryのどのマイクロソフト機能を使うべきですか。",
    "options": [
      { "letter": "A", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "B", "text": "Foundry Tools内のAzure Content Understanding", "isCorrect": false },
      { "letter": "C", "text": "Foundry Tools内のAzure Document Intelligence", "isCorrect": false },
      { "letter": "D", "text": "Foundry Tools内のAzure Vision", "isCorrect": true }
    ],
    "explanation": "Azure Visionには、画像を解析し、物体を検出し、欠陥などの視覚的なパターンを識別する機能が備わっています。Azure AI Searchは、テキストベースのコンテンツのインデックス作成や取得を目的として設計されています。Azure Document Intelligenceは、ドキュメントから構造化データを抽出するものです。Azure Content Understandingは、画像の識別・分類のためではなく、複数の種類のコンテンツをユーザーが定義した出力形式に変換するためのものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 45,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "従業員が、自然な言葉で社内コンテンツを検索し、概念的に関連する情報を見つけ出し、結果を特定のドキュメントカテゴリに絞り込める必要があります。この要件を支えるAzure AI Searchの機能はどれですか。",
    "options": [
      { "letter": "A", "text": "AIエンリッチメント", "isCorrect": false },
      { "letter": "B", "text": "ハイブリッド検索", "isCorrect": true },
      { "letter": "C", "text": "セマンティックランキング", "isCorrect": false },
      { "letter": "D", "text": "スキルセットによるインデックス作成", "isCorrect": false }
    ],
    "explanation": "ハイブリッド検索は、キーワード検索とベクターベースの検索を組み合わせることで、概念的に関連する結果を返し、ドキュメントの属性による結果の絞り込みにも対応します。AIエンリッチメントは、クエリの挙動を制御するのではなく、インデックス作成時にコンテンツを強化するものです。セマンティックランキングは関連性のスコアリングを向上させますが、複数の検索手法を組み合わせるものではありません。スキルセットによるインデックス作成は、高度なクエリ機能を実現するのではなく、取り込み時にコンテンツを処理するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 46,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "企業向けのAIソリューションを構築するために、Microsoft Foundryを評価しています。Foundryで利用できる2つのセキュリティ機能はどれですか。それぞれの正解は、完全な解決策を示しています。",
    "options": [
      { "letter": "A", "text": "テナント間でのモデル出力の公開共有", "isCorrect": false },
      { "letter": "B", "text": "展開済みモデルへの無制限な匿名アクセス", "isCorrect": false },
      { "letter": "C", "text": "共有された顧客データを使った基盤モデルの学習", "isCorrect": false },
      { "letter": "D", "text": "テナントの境界内での顧客データの分離", "isCorrect": true },
      { "letter": "E", "text": "ロールベースのアクセス制御（RBAC）のためのMicrosoft Entra IDとの統合", "isCorrect": true }
    ],
    "explanation": "FoundryはRBACのためのMicrosoft Entra IDとの統合をサポートしており、企業データを保護するためのテナントレベルでのデータ分離も保証します。出力の公開共有、共有顧客データを使ったモデルの学習、無制限な匿名アクセスは、いずれも企業向けセキュリティや分離の原則に反します。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 47,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "詳細な財務レポートを生成するために、Microsoft FoundryでGPTモデルを開発しています。このレポートでは、複数の複雑なデータ入力を分析し、構造化された要約を生成する必要があります。どの種類のモデルを使うべきですか。",
    "options": [
      { "letter": "A", "text": "大規模言語モデル（LLM）", "isCorrect": true },
      { "letter": "B", "text": "小型言語モデル（SLM）", "isCorrect": false },
      { "letter": "C", "text": "音声テキスト変換モデル", "isCorrect": false },
      { "letter": "D", "text": "ビジョンモデル", "isCorrect": false }
    ],
    "explanation": "LLMは、複数のデータ入力を統合する必要がある詳細なレポートの生成に適しています。SLMは軽量なタスクには向いていますが、複雑なレポート生成にはあまり適していません。音声テキスト変換モデルは音声入力を文字に起こすためのものです。ビジョンモデルは画像を解析するためのものであり、構造化された財務の要約を生成するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 48,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "企業向けのAIソリューションを構築するために、Microsoft Foundryを評価しています。Foundryを使うことのセキュリティ上の利点を正確に説明しているのはどれですか。",
    "options": [
      { "letter": "A", "text": "連携しているすべてのMicrosoft 365テナントの間で、モデルの出力を自動的に共有する。", "isCorrect": false },
      { "letter": "B", "text": "すべての企業データをパブリックな学習データセットにコピーする必要がある。", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Entra IDとの統合を有効にして、ロールベースのアクセス制御（RBAC）を適用する。", "isCorrect": true },
      { "letter": "D", "text": "データセキュリティを保ちながら、一般向けのユースケースについてはAIモデルへの匿名アクセスを許可する。", "isCorrect": false }
    ],
    "explanation": "FoundryはMicrosoft Entra IDと統合してRBACを適用することで、セキュリティで保護された企業向けのAI展開を支えます。匿名でのパブリックアクセスは、企業向けセキュリティの利点ではありません。テナント間で出力を自動的に共有することは、分離の原則に反します。企業データをパブリックな学習データセットにコピーする必要があるという考え方は、企業のセキュリティやプライバシーに関する実務と矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 49,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある会社は、事前学習済みモデルと微調整（ファインチューニング）済みモデルのどちらを使うかを検討しています。事前学習済みモデルと比べて、微調整されたモデルの主な特徴は何ですか。",
    "options": [
      { "letter": "A", "text": "事前学習済みモデルは、使用する前に必ずゼロから学習させる必要がある。", "isCorrect": false },
      { "letter": "B", "text": "事前学習済みモデルは、組織内部の専用データだけで学習させる。", "isCorrect": false },
      { "letter": "C", "text": "微調整されたモデルには学習データが不要で、ルールベースのロジックによって応答を生成する。", "isCorrect": false },
      { "letter": "D", "text": "微調整されたモデルには、対象となるタスクの性能を高めるために、追加でドメイン固有のデータが適用されている。", "isCorrect": true }
    ],
    "explanation": "微調整されたモデルは、一般的な事前学習済みの能力を土台にしつつ、特定のユースケースでの性能を高めるために、ドメイン固有のデータでさらに学習させたものです。事前学習済みモデルは幅広いデータセットで学習されており、そのまますぐに使用できます。ルールベースのシステムは生成モデルではなく、また事前学習済みモデルが独自の社内データだけに限定されているわけでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 50,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。効果的なAIガバナンスには、明確に定義されたポリシー、監視の仕組み、そして（　　）が必要です。",
    "options": [
      { "letter": "A", "text": "ビジネス、法務、技術の関係者にまたがる部門横断的な説明責任", "isCorrect": true },
      { "letter": "B", "text": "IT部門による排他的な所有権", "isCorrect": false },
      { "letter": "C", "text": "AI支援による意思決定から人間の関与を排除すること", "isCorrect": false },
      { "letter": "D", "text": "ベンダーが提供するコンプライアンス保証への全面的な依存", "isCorrect": false }
    ],
    "explanation": "ビジネス、法務、技術の関係者にまたがる部門横断的な説明責任が不可欠です。効果的なAIガバナンスには、リスクを管理し責任あるAIの利用を確保するために、共同での監視体制、明確な役割分担、組織的な連携が求められるためです。人間の関与を排除することは、責任あるAIにおける監視の考え方と矛盾します。IT部門だけの排他的な所有権では、企業全体のリスクやポリシー上の考慮事項に対応できません。ベンダーのコンプライアンスだけに頼っても、ガバナンスや説明責任に対する組織の責任はなくなりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 51,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社は、Microsoft CopilotとCopilotを利用したサービスを、さまざまなユーザーグループに展開する予定です。月額の固定ライセンスを必要とするユーザーもいれば、実際の利用量に応じて課金されるサービスを使うユーザーもいます。要件を満たす2つのライセンスモデルはどれですか。それぞれの正解は、完全な解決策を示しています。",
    "options": [
      { "letter": "A", "text": "永続的なオンプレミスのサーバーライセンス", "isCorrect": false },
      { "letter": "B", "text": "Azure AIサービスの容量に関する前払いのコミットメント", "isCorrect": false },
      { "letter": "C", "text": "Azureサブスクリプションにひも付いた従量課金制の課金モデル", "isCorrect": true },
      { "letter": "D", "text": "対象となるMicrosoft 365ユーザーに割り当てるCopilotアドオンライセンス", "isCorrect": true }
    ],
    "explanation": "Copilotアドオンライセンスは、対象となるMicrosoft 365ユーザーに固定の月額サブスクリプションモデルを提供し、Azureサブスクリプションにひも付いた従量課金制の課金モデルは、利用量に応じて課金されるCopilot利用サービスに対応します。Copilotでは永続的なオンプレミスライセンスは利用できず、前払いのAzure AIサービス容量コミットメントは、CopilotのライセンスではなくAzure AIサービスに対して適用されるものです。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 52,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Foundry Toolsの2つのワークロードが、それぞれ専用のサービスリソースを使っています。本番環境で稼働中の音声テキスト変換（Speech-to-text）のワークロードは、月間でおよそ200万分の音声を処理しており、利用量は安定しています。一方、請求書データ抽出のパイロットは、月間0〜60万ページと利用量に変動があります。\nこのうち、本番環境で稼働中の「音声テキスト変換のワークロード」には、どの価格モデルを使うべきですか。",
    "options": [
      { "letter": "A", "text": "Azureの予約（リザベーション）による価格設定", "isCorrect": false },
      { "letter": "B", "text": "コンピューティング向けのAzure Savings Plan", "isCorrect": false },
      { "letter": "C", "text": "コミットメント層の価格設定", "isCorrect": true },
      { "letter": "D", "text": "従量課金制の価格設定", "isCorrect": false }
    ],
    "explanation": "本番環境で稼働しており、毎月の利用量が安定して予測しやすいワークロードには、コミットメント層の価格設定が適しています。あらかじめ一定量の利用を見込んで契約することで、毎月の支出を予測しやすくなるためです。これに対し、利用量が変動するパイロット段階のワークロードには、無駄な過剰契約を避けられる従量課金制のほうが適しています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 53,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Foundry Toolsの2つのワークロードが、それぞれ専用のサービスリソースを使っています。本番環境で稼働中の音声テキスト変換（Speech-to-text）のワークロードは、月間でおよそ200万分の音声を処理しており、利用量は安定しています。一方、請求書データ抽出のパイロットは、月間0〜60万ページと利用量に変動があります。\nこのうち、パイロット段階の「請求書データ抽出のワークロード」には、どの価格モデルを使うべきですか。",
    "options": [
      { "letter": "A", "text": "Azureの予約（リザベーション）による価格設定", "isCorrect": false },
      { "letter": "B", "text": "コンピューティング向けのAzure Savings Plan", "isCorrect": false },
      { "letter": "C", "text": "コミットメント層の価格設定", "isCorrect": false },
      { "letter": "D", "text": "従量課金制の価格設定", "isCorrect": true }
    ],
    "explanation": "パイロット段階で月間の利用量が0〜60万ページと大きく変動するワークロードには、従量課金制の価格設定が適しています。利用量が確定していない段階で、あらかじめ大きなコミットメントを結んでしまうと、過剰契約や無駄なコストにつながるおそれがあるためです。利用量が安定している本番環境のワークロードには、コミットメント層の価格設定のほうが予測可能なコストを実現できます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 54,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社は、Microsoft Copilotの利用をすべての従業員に拡大する予定です。準備状況のレビューの中で、関係者から、Microsoft SharePoint OnlineやOneDriveに保存されているファイルに基づいてCopilotが応答を生成できるのかという質問がありました。Copilotは、ユーザーがアクセスできるコンテンツをどのように判断しますか。",
    "options": [
      { "letter": "A", "text": "Copilotは、テナント全体で一般公開されているドキュメントにのみアクセスできる。", "isCorrect": false },
      { "letter": "B", "text": "Copilotでは、参照するドキュメントごとに管理者が手動で承認する必要がある。", "isCorrect": false },
      { "letter": "C", "text": "Copilotは、ユーザーがアクセスを許可されているデータのみに基づいて応答を生成する。", "isCorrect": true },
      { "letter": "D", "text": "Copilotは、ユーザーのアクセス許可にかかわらず、Microsoft 365に保存されているすべての組織データにアクセスできる。", "isCorrect": false }
    ],
    "explanation": "Copilotは、Microsoft Graphに根ざした応答を生成し、既存のMicrosoft 365のアクセス許可を尊重します。つまり、ユーザーがすでに閲覧を許可されているコンテンツにのみアクセスします。すべてのテナントデータにアクセスできるわけではなく、公開ドキュメントだけに限定されるわけでもなく、操作のたびに手動でドキュメントを承認する必要もありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 55,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社はMicrosoft Copilotを評価しています。計画会議の中で、関係者から、Copilotで生成されたプロンプトや応答がMicrosoftによってAIモデルの学習に使われるのかという質問がありました。Microsoftによる Copilotのプロンプトと応答の扱いを正しく説明しているのはどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoftは、Copilotの基盤AIモデルを改善・再学習するために、顧客のプロンプトや応答を使用する。", "isCorrect": false },
      { "letter": "B", "text": "Microsoftは、拡張診断にオプトインしたテナントについてのみ、プロンプトや応答を使用する。", "isCorrect": false },
      { "letter": "C", "text": "Microsoftは、Copilotにおける顧客のプロンプトや応答を、自社の基盤AIモデルの学習には使用しない。", "isCorrect": true },
      { "letter": "D", "text": "管理者がMicrosoft 365管理センターでデータ共有を有効にしない限り、Microsoftはプロンプトや応答を使用しない。", "isCorrect": false }
    ],
    "explanation": "Microsoftは、Copilotにおける顧客のプロンプト、応答、データを、自社の基盤AIモデルの学習には使用しません。これにより、導入を検討する際のプライバシーやデータセキュリティに関する懸念に対応できます。他の選択肢は、モデルの学習が管理者の設定や診断の構成に左右されるとしたり、Microsoftが顧客データを再学習に使用するとしたりしており、Copilotに関してMicrosoftが公表しているデータの取り扱い方針とは合致しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 56,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社はMicrosoft Copilotを展開しています。初期のパイロットの結果からは、部門によって利用状況にばらつきがあることがわかりました。効果的かつ責任ある利用を広めるために、社内アドボケイトのネットワークを作る必要があります。目標を達成するための最善のアプローチは何ですか。",
    "options": [
      { "letter": "A", "text": "四半期ごとに従業員の間でアドボカシーの役割をローテーションする。", "isCorrect": false },
      { "letter": "B", "text": "明確な役割を割り当てずに、自発的な参加を促す。", "isCorrect": false },
      { "letter": "C", "text": "すべてのガイダンスやコミュニケーションを、IT部門からのみ発信するようにする。", "isCorrect": false },
      { "letter": "D", "text": "ピア同士の支援、フィードバックの収集、実践的な活用事例の共有など、明確な役割を定める。", "isCorrect": true }
    ],
    "explanation": "ピア同士の支援、フィードバックの収集、実践的な活用事例の共有といった明確な役割を定めることで、社内アドボケイトの活動に構造と説明責任が生まれ、一貫した導入と測定可能な効果につながります。役割を割り当てずに自発的な参加を促すだけでは効果が薄く、ITからの発信だけに限定するとピア主導の影響力や広がりが弱まり、役割をローテーションすると継続性や専門性の育成が妨げられがちです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 57,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたは、社内チーム向けに機密性の高い法務文書を要約するカスタムAIアシスタントの展開を推進する立場にあります。このアシスタントは、Microsoft 365に保存されている機密性の高い会社データを扱います。機密情報を保護し、許可のないデータの露出を防ぐことで、このソリューションがMicrosoftの責任あるAI基準に沿ったものとなるようにする必要があります。どの原則を優先すべきですか。",
    "options": [
      { "letter": "A", "text": "公平性", "isCorrect": false },
      { "letter": "B", "text": "包括性", "isCorrect": false },
      { "letter": "C", "text": "プライバシーとセキュリティ", "isCorrect": true },
      { "letter": "D", "text": "透明性", "isCorrect": false }
    ],
    "explanation": "プライバシーとセキュリティが正しい原則です。機密性の高い法務データが保護され、アクセスが制御され、AIシステムが許可のない開示を防げるように、ガバナンスを整える必要があるためです。公平性はAIの出力における偏りの軽減に関するものであり、このシナリオでの主な関心事ではありません。包括性は多様なユーザーがアクセスしやすいシステムの設計に関するものであり、機密データの保護とは異なります。透明性はユーザーがAIの利用状況を理解できるようにするものであり、データ保護やアクセス制御に直接対応するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 58,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。Microsoft Copilotの導入時にデータのセキュリティとプライバシーのリスクを軽減するには、組織が（　　）ようにする必要があります。",
    "options": [
      { "letter": "A", "text": "既存のMicrosoft Purviewのデータ損失防止（DLP）ポリシーと機密度ラベルのポリシーが適切に構成されている", "isCorrect": true },
      { "letter": "B", "text": "Microsoft Copilotの利用を役員のみに限定する", "isCorrect": false },
      { "letter": "C", "text": "ネットワークのファイアウォールルールによって外部のAIサービスをブロックする", "isCorrect": false },
      { "letter": "D", "text": "ユーザーがMicrosoft SharePoint OnlineやOneDriveにアクセスできないよう制限する", "isCorrect": false }
    ],
    "explanation": "DLPポリシーと機密度ラベルのポリシーが適切に構成されていることを確認すれば、Copilotが応答を生成する際に、機密情報をどのように分類し共有するかをコントロールできます。Copilotの利用を役員だけに限定しても、データ漏えいのリスクは軽減されません。外部のAIサービスをブロックしても、社内のMicrosoft 365ガバナンスの管理には対応できず、SharePointやOneDriveへのアクセスを制限すると、AIに関するデータ保護には対応しないまま、通常のコラボレーションを妨げてしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 59,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "大規模な顧客向けコミュニケーションを生成するAIソリューションを展開する予定です。経営層は、展開前にMicrosoftの責任あるAIの原則を組み込むことの、ビジネス上の重要性を理解したいと考えています。展開前に責任あるAIの原則を適用する理由を説明する必要があります。何を説明すべきですか。",
    "options": [
      { "letter": "A", "text": "自動化された意思決定のスピードが上がる。", "isCorrect": false },
      { "letter": "B", "text": "AIの成果に対する説明責任をMicrosoftに移す。", "isCorrect": false },
      { "letter": "C", "text": "有害で偏った、またはコンプライアンスに反する出力のリスクを軽減する。", "isCorrect": true },
      { "letter": "D", "text": "AIが生成したコンテンツに対する人間によるレビューが不要になり、コストが削減される。", "isCorrect": false }
    ],
    "explanation": "有害で偏った、あるいはコンプライアンスに反する出力のリスクを軽減することは、顧客の保護や信頼の維持、組織のリスク管理における責任あるAIの重要性を反映しています。責任あるAIは人間による監視の必要性をなくすものではなく、主に自動化のスピードを上げることを目的としたものでもありません。AIの成果に対する説明責任は組織に残り続け、Microsoftに移されることはありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 60,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある組織では、ITが技術的な準備状況を管理し、イネーブルメントチームがユーザー教育を担当し、各事業部門がAIのユースケースを実装しています。AIに関する意思決定は、組織内でそれぞれ独立して行われています。\n既存チームの役割と重複しない形で、戦略的な方向性と部門横断的な連携を担うAI協議会を設置する必要があります。\nこの協議会の「戦略と監督」という役割には、次のうちどの責務を割り当てるべきですか。",
    "options": [
      { "letter": "A", "text": "AIプラットフォームを運用管理する", "isCorrect": false },
      { "letter": "B", "text": "ビジネス、IT、セキュリティ、法務の関係者を連携させる", "isCorrect": false },
      { "letter": "C", "text": "ユーザー教育を提供する", "isCorrect": false },
      { "letter": "D", "text": "AIソリューションを実装する", "isCorrect": false },
      { "letter": "E", "text": "AI利用の方向性とガードレールを設定する", "isCorrect": true }
    ],
    "explanation": "このシナリオでは、AIプラットフォームの運用管理はすでにITが、ユーザー教育はすでにイネーブルメントチームが、AIソリューションの実装はすでに各事業部門が担っています。したがって、協議会の「戦略と監督」の役割として残るのは、組織全体としてAIをどう使うかという方向性やガードレールを定めることであり、これは既存チームの役割と重複しない、より上位のガバナンス機能です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 61,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある組織では、ITが技術的な準備状況を管理し、イネーブルメントチームがユーザー教育を担当し、各事業部門がAIのユースケースを実装しています。AIに関する意思決定は、組織内でそれぞれ独立して行われています。\n既存チームの役割と重複しない形で、戦略的な方向性と部門横断的な連携を担うAI協議会を設置する必要があります。\nこの協議会の「部門横断の連携」という役割には、次のうちどの責務を割り当てるべきですか。",
    "options": [
      { "letter": "A", "text": "AIプラットフォームを運用管理する", "isCorrect": false },
      { "letter": "B", "text": "ビジネス、IT、セキュリティ、法務の関係者を連携させる", "isCorrect": true },
      { "letter": "C", "text": "ユーザー教育を提供する", "isCorrect": false },
      { "letter": "D", "text": "AIソリューションを実装する", "isCorrect": false },
      { "letter": "E", "text": "AI利用の方向性とガードレールを設定する", "isCorrect": false }
    ],
    "explanation": "AIプラットフォームの運用管理、ユーザー教育、AIソリューションの実装は、すでにそれぞれIT・イネーブルメントチーム・各事業部門が担っています。協議会に残されている「部門横断の連携」という役割は、ビジネス・IT・セキュリティ・法務といった異なる関係者の間を調整し、一貫した方向性のもとで協力できるようにすることであり、既存チームの業務の重複ではなく、組織横断的な調整機能にあたります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 62,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。AIチャンピオンプログラムは、主に（　　）ために設計されています。",
    "options": [
      { "letter": "A", "text": "AIに関するすべての意思決定をIT部門に一元化する", "isCorrect": false },
      { "letter": "B", "text": "各チームで責任ある効果的なAI利用を促す、ピア（仲間）によるアドボケイトを育てる", "isCorrect": true },
      { "letter": "C", "text": "AIの利用を少数の技術系ユーザーグループに限定する", "isCorrect": false },
      { "letter": "D", "text": "正式なガバナンスやコンプライアンスのプロセスを置き換える", "isCorrect": false }
    ],
    "explanation": "AIチャンピオンプログラムは、責任ある効果的なAI利用を促進し、ベストプラクティスを共有し、部門間のエンゲージメントを高めるピアアドボケイトを育成するためのものです。IT部門にすべての意思決定を一元化すると部門間の関与が弱まり、AI利用を技術系ユーザーに限定すると導入が広がりにくくなり、ガバナンスプロセスの置き換えという位置づけは、監視をなくすのではなく導入を後押しするというチャンピオン本来の目的を誤って捉えたものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 63,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある会社は、産業機器を扱う現場の技術者向けに、自動でメンテナンス手順を生成するAIソリューションを展開しています。展開前に、このソリューションがMicrosoftの責任あるAIの原則に沿っていることを、経営層として確認する必要があります。不正確または安全でない指示によって、業務の中断やけがが起きるリスクを軽減する必要があります。何を優先すべきですか。",
    "options": [
      { "letter": "A", "text": "モデルがアクセスできる過去のメンテナンスログの範囲をすべて拡大する。", "isCorrect": false },
      { "letter": "B", "text": "自動生成される指示のスピードを上げる。", "isCorrect": false },
      { "letter": "C", "text": "AIシステムがどのように提案を生成しているかについて、外部への可視性を制限する。", "isCorrect": false },
      { "letter": "D", "text": "出力の検証とセーフガードの実装を行う。", "isCorrect": true }
    ],
    "explanation": "安全でない応答を検出・防止するために出力の検証とセーフガードを実装することは、有害で不正確なガイダンスのリスクを下げるという点で、責任あるAIにおける信頼性と安全性の原則に沿っています。過去のログへのアクセスを広げると文脈は改善するかもしれませんが、安全性の管理は保証されません。生成スピードを上げても信頼性に関するリスクには対応できません。可視性を制限すると透明性が下がるだけで、安全でない出力を減らすことにはつながりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 64,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたは、人事ポリシーに関する質問に答えるMicrosoft CopilotとCopilot Studioのエージェントを展開しています。このエージェントは、GDPRで規制対象となる個人データを含むMicrosoft SharePoint Onlineのサイトからコンテンツを取得します。経営層は、アクセス許可が過度に広く設定されているSharePointサイトの内容が応答に表れてしまうことを懸念しています。現在のエージェントと、今後作成されるすべてのエージェントについて、この懸念を解消する必要があります。何をすべきですか。",
    "options": [
      { "letter": "A", "text": "SharePointのアクセス許可を見直し、最小権限アクセスを徹底する。", "isCorrect": true },
      { "letter": "B", "text": "Microsoft 365 Appsでコンテンツを分析する連携機能を無効にする。", "isCorrect": false },
      { "letter": "C", "text": "Copilotのコンテンツフィルタリングを使って、機密性の高いデータが応答に表示されないようにする。", "isCorrect": false },
      { "letter": "D", "text": "統合アプリ内のすべてのエージェントを有効にし、必要なときだけユーザーがエージェントを有効化するようにする。", "isCorrect": false }
    ],
    "explanation": "SharePointのアクセス許可を見直して修正し、最小権限アクセスを徹底することで、Copilotやそのエージェントはユーザーがもともとアクセスを許可されているコンテンツのみを返すようになり、責任あるAIのガバナンスやアクセス制御の原則に沿った対応となります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 65,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "組織全体でAIソリューションをどのように評価・承認・監視するかを定めるAIガバナンスフレームワークを策定しています。経営層からは、部門横断的な監視と、Microsoftの責任あるAIの原則との整合性が求められています。一貫したポリシーの適用とリスク管理を保証するガバナンス管理を確立する必要があります。何を実装すべきですか。",
    "options": [
      { "letter": "A", "text": "すべてのAI監視の責任をMicrosoftに移すベンダー契約", "isCorrect": false },
      { "letter": "B", "text": "ビジネス、法務、コンプライアンス、IT部門の代表者を含むAI協議会", "isCorrect": true },
      { "letter": "C", "text": "各部門が個別にAIソリューションを承認できるようにするAIセンターオブエクセレンス（AI CoE）のポリシー", "isCorrect": false },
      { "letter": "D", "text": "IT部門だけにAI関連の意思決定のレビューを委ね、レビュープロセスを効率化するという要件", "isCorrect": false }
    ],
    "explanation": "ビジネス、法務、コンプライアンス、IT部門の代表者を含むAI協議会は、体系立った監視、部門をまたいだ説明責任、そして責任あるAIガバナンスポリシーの一貫した運用を支えます。各部門が個別にAIソリューションを承認できるようにすると、ガバナンスが分断されてリスクが高まります。監視をIT部門だけに限定すると、法的・倫理的・ビジネス上の考慮事項に対応できません。監視をベンダーに委ねても、組織のAIガバナンスに対する責任がなくなるわけではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 66,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社は、複数の部門にわたってMicrosoft Copilotを展開する予定です。経営層は、責任あるAIの実践、ビジネスとの整合性、そして強力なユーザー導入を確保したいと考えています。展開を主導する導入チームを編成する必要があります。どのようなチーム体制を構築すべきですか。",
    "options": [
      { "letter": "A", "text": "意思決定をエグゼクティブ層だけに限定する。", "isCorrect": false },
      { "letter": "B", "text": "Copilotの展開をすべてIT部門に委ねる。", "isCorrect": false },
      { "letter": "C", "text": "各部門がそれぞれ独立してCopilotの利用を管理するようにする。", "isCorrect": false },
      { "letter": "D", "text": "IT、セキュリティ、コンプライアンス、ビジネス側の関係者を含む部門横断的なチームを編成する。", "isCorrect": true }
    ],
    "explanation": "IT、セキュリティ、コンプライアンス、ビジネス側の関係者を含む部門横断的なチームは、ガバナンスやリスク管理、ビジネス目標との整合性を確保しながら、組織全体で足並みのそろった導入を支えます。展開をIT部門だけに委ねるとビジネス側の関与が弱まり、意思決定をエグゼクティブ層に限定すると円滑な変革管理に必要な現場の知見が欠けてしまい、各部門が独立して管理すると、ガバナンスが一貫せず導入も断片的になってしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 67,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある組織では、すべてのユーザーが、Microsoft Copilotを含まない対象のMicrosoft 365サブスクリプションを利用しています。次の要件を満たすように、ユーザーグループごとにCopilotのオプションを選ぶ必要があります。\n・臨時のユーザーには、既存のサブスクリプションに含まれるWebベースのチャットのみが必要\n・頻繁に利用するユーザーには、業務データに接地したチャットと、共有テナントデータにアクセスできる宣言型エージェントが必要で、かつ利用量に応じた追加課金は発生させない\n・現行のMicrosoft 365サブスクリプションは、置き換えたりアップグレードしたりしない\nこのうち、「臨時のユーザー」には、どのCopilotオプションを使うべきですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365 E7サブスクリプション", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Copilot Chat", "isCorrect": true },
      { "letter": "C", "text": "Microsoft Copilot Chat（利用量に応じた課金）", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilotライセンス", "isCorrect": false }
    ],
    "explanation": "Microsoft Copilot Chatは、既存の対象Microsoft 365サブスクリプションに含まれるWebベースのチャットであり、追加費用や追加ライセンスなしに利用できます。E7サブスクリプションへの切り替えや利用量課金のオプションは、既存サブスクリプションを置き換えない・利用量に応じた追加課金をしないという要件に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 68,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある組織では、すべてのユーザーが、Microsoft Copilotを含まない対象のMicrosoft 365サブスクリプションを利用しています。次の要件を満たすように、ユーザーグループごとにCopilotのオプションを選ぶ必要があります。\n・臨時のユーザーには、既存のサブスクリプションに含まれるWebベースのチャットのみが必要\n・頻繁に利用するユーザーには、業務データに接地したチャットと、共有テナントデータにアクセスできる宣言型エージェントが必要で、かつ利用量に応じた追加課金は発生させない\n・現行のMicrosoft 365サブスクリプションは、置き換えたりアップグレードしたりしない\nこのうち、「頻繁に利用するユーザー」には、どのCopilotオプションを使うべきですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365 E7サブスクリプション", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Copilot Chat", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Copilot Chat（利用量に応じた課金）", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilotライセンス", "isCorrect": true }
    ],
    "explanation": "Microsoft Copilotライセンスは、固定額のアドオンライセンスとして、業務データに接地したチャットや、共有テナントデータにアクセスできる宣言型エージェントの利用を含んでおり、利用量に応じた課金ではなく定額で提供されます。E7サブスクリプションへの切り替えは既存サブスクリプションの置き換え・アップグレードにあたり、利用量課金のオプションは「追加課金を発生させない」という要件に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 69,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "文を正しく補完する回答を選んでください。Microsoft Copilotのライセンスオプションには、（　　）が含まれます。",
    "options": [
      { "letter": "A", "text": "従量課金制とユーザー単位のサブスクリプションライセンス", "isCorrect": true },
      { "letter": "B", "text": "デバイス単位の永久ライセンスと従量課金制", "isCorrect": false },
      { "letter": "C", "text": "前払いのサーバーライセンスと年間のデバイスサブスクリプション", "isCorrect": false },
      { "letter": "D", "text": "すべてのMicrosoft 365プランに自動的に含まれる利用権", "isCorrect": false }
    ],
    "explanation": "Copilotのライセンスには、ユーザー単位のサブスクリプションライセンスに加え、一部のCopilot利用サービスについては従量課金制の課金モデルが含まれます。デバイス単位の永久ライセンスは提供されておらず、前払いのサーバーライセンスはCopilotには適用されません。また、Copilotの機能がすべてのMicrosoft 365プランに自動的に含まれているわけでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 70,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの会社では、毎月数千件の取引先契約を処理しています。法務部門は、更新日や支払い条件、責任条項といった項目を自動的に抽出し、レポート用にデータを構造化する必要があります。どのMicrosoft Foundryの機能を使うべきですか。",
    "options": [
      { "letter": "A", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "B", "text": "Foundry Tools内のAzure Content Understanding", "isCorrect": true },
      { "letter": "C", "text": "モデルの微調整（ファインチューニング）", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Agent Framework", "isCorrect": false }
    ],
    "explanation": "Content Understandingは、契約書やフォームなどのドキュメントから主要な情報を構造化して抽出できるため、特定の項目を自動的に識別・整理するのに適しています。Azure AI Searchは構造化抽出ではなく検索に重点を置いており、モデルの微調整はモデルの挙動を調整するものでドキュメントの項目抽出は行いません。Microsoft Agent Frameworkは、構造化データの抽出ではなく、プロンプトやワークフローのオーケストレーションに使われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 71,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "従業員が、自然な言葉で社内コンテンツを検索し、概念的に関連する情報を見つけ出し、結果を特定のドキュメントカテゴリに絞り込める必要があります。この要件を支えるAzure AI Searchの機能はどれですか。",
    "options": [
      { "letter": "A", "text": "AIエンリッチメント", "isCorrect": false },
      { "letter": "B", "text": "ハイブリッド検索", "isCorrect": true },
      { "letter": "C", "text": "セマンティックランキング", "isCorrect": false },
      { "letter": "D", "text": "スキルセットによるインデックス作成", "isCorrect": false }
    ],
    "explanation": "ハイブリッド検索は、キーワード検索とベクターベースの検索を組み合わせることで、概念的に関連する結果を返し、ドキュメントの属性による結果の絞り込みにも対応します。AIエンリッチメントは、クエリの挙動を制御するのではなく、インデックス作成時にコンテンツを強化するものです。セマンティックランキングは関連性のスコアリングを向上させますが、複数の検索手法を組み合わせるものではありません。スキルセットによるインデックス作成は、高度なクエリ機能を実現するのではなく、取り込み時にコンテンツを処理するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 72,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "文を正しく補完する回答を選んでください。ある会社は、従業員がブラウザーやモバイル端末から、カスタム開発をすることなく、組織のデータやウェブ上のデータについて質問できるようにしたいと考えています。この会社には、（　　）ことを推奨します。",
    "options": [
      { "letter": "A", "text": "Microsoft Copilot Chatを採用する", "isCorrect": true },
      { "letter": "B", "text": "カスタムエージェントを使ってMicrosoft Copilotを拡張する", "isCorrect": false },
      { "letter": "C", "text": "Azure AIサービスを使ってカスタムCopilotを構築する", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Foundry Toolsを使ったエージェントを採用する", "isCorrect": false }
    ],
    "explanation": "Copilot Chatは、開発を必要とせずに、ブラウザーやモバイル端末から、組織のデータに根ざし、ウェブ上のコンテンツも取り込める会話体験を提供します。カスタムCopilotの構築やエージェントによる拡張には開発作業が必要です。Foundryのエージェントは、採用前に必ずカスタム開発が必要になるうえ、採用のためのチューニングや変更にもさらに開発が必要となり、「カスタム開発を避ける」という要件に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 73,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "文を正しく補完する回答を選んでください。契約条件や更新日といった構造化データを、大量のドキュメントから抽出する必要がある場合、会社は（　　）を使うべきです。",
    "options": [
      { "letter": "A", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "B", "text": "Foundry Tools内のAzure Document Intelligence", "isCorrect": true },
      { "letter": "C", "text": "Foundry Tools内のAzure Vision", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Foundry内のプロンプトフロー", "isCorrect": false }
    ],
    "explanation": "Azure Document Intelligenceは、契約書などのドキュメントから構造化データを抽出できます。Azure AI Searchは、構造化された項目の抽出ではなく、インデックス作成や検索を目的として設計されています。Azure Visionは画像や視覚情報の解析に重点を置いています。プロンプトフローはAIのワークフローをオーケストレーションするものであり、ドキュメントの項目抽出は行いません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 74,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある従業員は、許可されている組織内の電子メール、ファイル、会議、予定表の情報を自動的にコンテキストとして使ってくれるAIアシスタントを必要としています。この要件に合うソリューションはどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft Copilot", "isCorrect": true },
      { "letter": "B", "text": "Microsoft Copilot Chat", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Copilot Studio", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Security Copilot", "isCorrect": false }
    ],
    "explanation": "正解はMicrosoft Copilotです。Microsoft Copilotは、許可されている電子メールやファイル、会議、予定表といった組織内のデータを、自動的にコンテキストとして利用できます。Microsoft Copilot Chatは主にウェブに根ざしたものであり、組織のコンテンツは基本的にユーザー自身が提供するか、対応するアプリのコンテキストとして使えるか、あるいはエージェントを通じて利用する必要があり、Microsoft Graphデータ全体に自動的に根ざすわけではありません。Microsoft Copilot Studioはエージェントの作成・管理に使われ、Microsoft Security Copilotはセキュリティ関連のタスク向けです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 75,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの会社は、複数の部門にまたがる機密性の高い社内データを扱う生成AIソリューションの構築に、Microsoft Foundryを使う予定です。この要件を支えるFoundryの利点はどれですか。",
    "options": [
      { "letter": "A", "text": "モデルの出力が組織間で共有され、コラボレーションが促進される。", "isCorrect": false },
      { "letter": "B", "text": "モデルの利用中、企業データが会社のテナント境界内にとどまる。", "isCorrect": true },
      { "letter": "C", "text": "各アプリケーションチームが、それぞれ独立してAIソリューションへのユーザーアクセスを管理する。", "isCorrect": false },
      { "letter": "D", "text": "精度を高めるために、集約された顧客データを使って基盤モデルが再学習される。", "isCorrect": false }
    ],
    "explanation": "Foundryは、企業データがモデルの利用中も会社のテナント境界内にとどまることを保証し、機密情報の安全な取り扱いを支えます。集約された顧客データを使って基盤モデルを再学習することは、一般的な企業向けセキュリティの実務ではありません。モデル出力を組織間で共有することは、安全なデータの分離とは相容れません。アプリケーションチームが個別にアクセスを管理することは、一元化された企業向けセキュリティ管理にはなりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 76,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの会社はAIを活用して、次のことを行いたいと考えています。Microsoft 365データに基づいてコンテンツを生成する。外部のCRMシステムのデータを取り込む。最も適切なアプローチを推奨する必要があり、ソリューションには最小限の開発作業しかかけられません。何を推奨すればよいですか。",
    "options": [
      { "letter": "A", "text": "Azure AIサービスを使ってカスタムのAIソリューションを構築する。", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365内でそのまま提供されているMicrosoft Copilotを使う。", "isCorrect": false },
      { "letter": "C", "text": "コネクタやプラグインを使ってMicrosoft Copilotを拡張する。", "isCorrect": true },
      { "letter": "D", "text": "Microsoft Copilot Studioを使って、独立した会話型エージェントを作成する。", "isCorrect": false }
    ],
    "explanation": "コネクタやプラグインを使ってMicrosoft Copilotを拡張すれば、会社は外部のCRMデータを取り込みつつ、引き続きMicrosoft 365データも活用でき、複数のアプリケーションにまたがる統合ポイントが増えることも避けられます。提供されたままの形でCopilotを採用すると、Microsoft 365データには対応できますが、外部システムは取り込めません。Azure AIやAzure OpenAIを使ってカスタムソリューションを構築するのは、必要以上に多くの開発・運用の労力を要します。Copilot Studioで独立した会話型エージェントを作成しても、このシナリオで求められるMicrosoft 365データとの密接な統合は得られません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 77,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "文を正しく補完する回答を選んでください。Microsoft Copilotアプリでは、ユーザーが（　　）できるようになります。",
    "options": [
      { "letter": "A", "text": "Azure AIサービスを使って、完全にカスタムなAIオーケストレーションソリューションを構築する", "isCorrect": false },
      { "letter": "B", "text": "Microsoft FoundryのAPIを使って機能を拡張する", "isCorrect": false },
      { "letter": "C", "text": "テナント単位のCopilotライセンスと課金の設定を管理する", "isCorrect": false },
      { "letter": "D", "text": "Microsoft 365全体にわたって、チャット・検索・エージェント・コンテンツ作成を一つにまとめた体験を利用する", "isCorrect": true }
    ],
    "explanation": "Microsoft Copilotアプリは、Microsoft 365全体にわたって、チャット・検索・エージェント・コンテンツ作成を一つにまとめた体験を提供します。完全にカスタムなAIオーケストレーションソリューションの構築は、Azure AIサービスを使って行うものです。ライセンスや課金の管理は、Microsoft 365の管理機能を通じて行います。FoundryのAPIはCopilotのエージェントの中で利用できますが、それ自体はCopilotアプリの機能ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 78,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある地域マネージャーが出張中で、次のことを行う必要があります。組織のドキュメントについて質問する。最近のプロジェクト更新状況の要約を生成する。モバイル端末から下書きの返信を作成する。このマネージャーはどのCopilot体験を使うべきですか。",
    "options": [
      { "letter": "A", "text": "Excel内のCopilot", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Teams内のCopilot", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Copilot Chat", "isCorrect": true },
      { "letter": "D", "text": "Microsoft Copilot Studio", "isCorrect": false }
    ],
    "explanation": "Copilot Chat（Web版・モバイル版）は、Microsoft 365データに根ざした会話体験を提供し、デバイスを問わず質問への回答、要約の生成、返信の下書き作成ができます。Excel内のCopilotはExcelの文脈における分析や情報提供を行い、Teams内のCopilotはドキュメントではなくチャットや通話の要約・情報提供を行います。Copilot Studioはエンドユーザー向けのチャット体験ではなく、カスタムエージェントの構築に使われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 79,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるユーザーが、平易な言葉でクエリを入力し、ランキング付けされた結果を確認することで、Microsoft 365全体から特定の組織内コンテンツを見つけ出す必要があります。この作業を支えるCopilot体験はどれですか。",
    "options": [
      { "letter": "A", "text": "Word内のCopilot", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Copilot Search", "isCorrect": true },
      { "letter": "C", "text": "Microsoft Copilot Chat", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilot Studio", "isCorrect": false }
    ],
    "explanation": "Microsoft Copilot Searchを使うと、ユーザーは平易な言葉でクエリを入力し、Microsoft 365のコンテンツ全体からランキング付けされた結果を取得できます。Copilot Chatは会話形式の支援を提供し、Word内のCopilotは文書の作成・編集を支援し、Copilot Studioはランキング付けされた組織内コンテンツの取得ではなく、カスタムエージェントの構築に使われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 80,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある営業マネージャーが、次のことを行いたいと考えています。会議の会話記録を、アクションアイテム付きの要約に変える。参加者向けのフォローアップメールを下書きする。議論の内容に基づいて提案書を作成する。会議の要約とアクションアイテムを生成するために、営業マネージャーが最初に使うべきCopilot体験はどれですか。",
    "options": [
      { "letter": "A", "text": "Excel内のCopilot", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Teams内のCopilot", "isCorrect": true },
      { "letter": "C", "text": "Word内のCopilot", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilot Studio", "isCorrect": false }
    ],
    "explanation": "Teams内のCopilotは、会議の会話記録を要約し、会議中のやり取りから直接アクションアイテムを抽出できます。Word内のCopilotは文書の下書きや編集を支援しますが、ライブの会議記録から要約を生成するものではありません。Excel内のCopilotは構造化データの分析に重点を置いています。Copilot Studioは、会議の要約ではなく、カスタムエージェントの構築に使われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 81,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "企業向けのAIソリューションを構築するために、Microsoft Foundryを評価しています。Foundryで利用できる2つのセキュリティ機能はどれですか。それぞれの正解は、完全な解決策を示しています。",
    "options": [
      { "letter": "A", "text": "テナント間でのモデル出力の公開共有", "isCorrect": false },
      { "letter": "B", "text": "展開済みモデルへの無制限な匿名アクセス", "isCorrect": false },
      { "letter": "C", "text": "共有された顧客データを使った基盤モデルの学習", "isCorrect": false },
      { "letter": "D", "text": "テナントの境界内での顧客データの分離", "isCorrect": true },
      { "letter": "E", "text": "ロールベースのアクセス制御（RBAC）のためのMicrosoft Entra IDとの統合", "isCorrect": true }
    ],
    "explanation": "FoundryはRBACのためのMicrosoft Entra IDとの統合をサポートしており、企業データを保護するためのテナントレベルでのデータ分離も保証します。出力の公開共有、共有顧客データを使ったモデルの学習、無制限な匿名アクセスは、いずれも企業向けセキュリティや分離の原則に反します。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 82,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "文を正しく補完する回答を選んでください。スプレッドシート内の構造化データを扱い、すぐに使える既製のソリューションで傾向を把握する必要がある場合は、（　　）を使うべきです。",
    "options": [
      { "letter": "A", "text": "Microsoft Copilot内のAnalyst", "isCorrect": true },
      { "letter": "B", "text": "Microsoft Graph内のAPI", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Teams内のCopilot", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilot内のResearcher", "isCorrect": false }
    ],
    "explanation": "Copilot内のAnalystは、スプレッドシート内の構造化データを扱い、数式を生成し、傾向を把握するために設計されています。Copilot内のResearcherは、複数の情報源から情報を統合し、構造化された文章の出力を作ることを目的としています。Teams内のCopilotはTeamsのチャットを要約し、知見を提供するために使われます。Microsoft Graphは、コンテキストに応じたデータやアクセス許可を考慮したアクセスを提供しますが、スプレッドシートに特化した機能は提供しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 83,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "顧客がアップロードした製品画像を解析して、物体を自動的に検出し、潜在的な欠陥を特定する必要があります。どのMicrosoft Foundryの機能を使うべきですか。",
    "options": [
      { "letter": "A", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "B", "text": "Foundry Tools内のAzure Content Understanding", "isCorrect": false },
      { "letter": "C", "text": "Foundry Tools内のAzure Document Intelligence", "isCorrect": false },
      { "letter": "D", "text": "Foundry Tools内のAzure Vision", "isCorrect": true }
    ],
    "explanation": "Azure Visionには、画像を解析し、物体を検出し、欠陥などの視覚的なパターンを識別する機能が備わっています。Azure AI Searchは、テキストベースのコンテンツのインデックス作成や取得を目的として設計されています。Azure Document Intelligenceは、ドキュメントから構造化データを抽出するものです。Azure Content Understandingは、画像の識別・分類のためではなく、複数の種類のコンテンツをユーザーが定義した出力形式に変換するためのものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 84,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの会社には、サポートポータルを利用する社外顧客向けの会話型ソリューションが必要です。エージェントを設計・テストし、複数のチャネルに公開できる必要があり、テナントのAPIやMicrosoft Power Automateのフローを呼び出せる必要もあります。どのソリューションを使うべきですか。",
    "options": [
      { "letter": "A", "text": "Microsoft Copilot Studio", "isCorrect": true },
      { "letter": "B", "text": "Microsoft Teams内のCopilot", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Copilot Chat", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilotのエージェントビルダー", "isCorrect": false }
    ],
    "explanation": "Copilot Studioを使うと、作成者は外部のウェブサイトを含む複数のチャネル向けにCopilotを設計・テスト・公開でき、複数ステップにわたるアクションのためにAPIやPower Automateのフローを呼び出すこともできます。Copilot ChatやTeams内のCopilotはエンドユーザー向けの会話体験を提供しますが、複数チャネルへの公開や高度なオーケストレーションには対応していません。エージェントビルダーはCopilotの体験を拡張しますが、ここで必要とされる完全なマルチチャネル展開やワークフロー機能は提供しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 85,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの会社は、より広いMicrosoft 365環境の一部として、Microsoft Copilotを評価しています。経営層は、統合されたMicrosoft AIソリューションが、生産性を高めながらどのようにリスクを軽減できるかを理解したいと考えています。この統合型のアプローチには、どのような利点がありますか。",
    "options": [
      { "letter": "A", "text": "既存のMicrosoft 365アクセス許可を自動的に上書きするAIの応答", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365のポリシーに沿った、組み込みのアクセス許可の絞り込みとコンプライアンス管理", "isCorrect": true },
      { "letter": "C", "text": "Microsoft 365テナントの外部での独立したデータ保存", "isCorrect": false },
      { "letter": "D", "text": "既定で、組織データとウェブの両方への無制限なアクセス", "isCorrect": false }
    ],
    "explanation": "Microsoft Copilotのような統合型のMicrosoft AIソリューションは、Microsoft 365のセキュリティ・コンプライアンス・アクセス許可の範囲内で動作します。既存のアクセス制御を尊重し、テナントにすでに設定されているコンプライアンス機能を活用することで、組織のリスクを軽減します。アクセス許可を上書きしたり、既定でテナントの外部にデータを移動させたり、組織データとウェブコンテンツへの無制限なアクセスを提供したりすることはありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 86,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "2つの生成AIアプリケーションを計画しています。「リサーチアシスタント」は、幅広い業務トピックに回答できる必要があり、学習用データセットを新たに作ることなく早期にリリースする必要があります。「保険金請求アシスタント」は、保険分野の専門用語と定型の応答スタイルを一貫して使う必要がありますが、プロンプトエンジニアリングや少数例を使った学習（few-shot learning）では十分な精度の応答が得られておらず、高品質で代表的な入出力の例が数百件用意されています。\n不要なモデルの学習は避けつつ、それぞれのアプリケーションに合ったモデルの方式を選ぶ必要があります。「リサーチアシスタント」には、どのモデル方式を使うべきですか。",
    "options": [
      { "letter": "A", "text": "微調整された事前学習済みモデル", "isCorrect": false },
      { "letter": "B", "text": "ゼロから学習させたモデル", "isCorrect": false },
      { "letter": "C", "text": "事前学習済みの基盤モデル", "isCorrect": true }
    ],
    "explanation": "幅広い業務トピックに答える必要があり、学習データセットを新たに用意せずに早期にリリースしたいという要件には、追加の学習なしに幅広い知識をすぐに活用できる事前学習済みの基盤モデルが適しています。微調整されたモデルは、専門用語や応答スタイルを一貫させる必要がある、より限定的な用途に向いています。ゼロからの学習は、適切な事前学習済みモデルがすでに存在する場合、不要かつ非効率です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 87,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "2つの生成AIアプリケーションを計画しています。「リサーチアシスタント」は、幅広い業務トピックに回答できる必要があり、学習用データセットを新たに作ることなく早期にリリースする必要があります。「保険金請求アシスタント」は、保険分野の専門用語と定型の応答スタイルを一貫して使う必要がありますが、プロンプトエンジニアリングや少数例を使った学習（few-shot learning）では十分な精度の応答が得られておらず、高品質で代表的な入出力の例が数百件用意されています。\n不要なモデルの学習は避けつつ、それぞれのアプリケーションに合ったモデルの方式を選ぶ必要があります。「保険金請求アシスタント」には、どのモデル方式を使うべきですか。",
    "options": [
      { "letter": "A", "text": "微調整された事前学習済みモデル", "isCorrect": true },
      { "letter": "B", "text": "ゼロから学習させたモデル", "isCorrect": false },
      { "letter": "C", "text": "事前学習済みの基盤モデル", "isCorrect": false }
    ],
    "explanation": "専門用語や定型の応答スタイルを一貫して使う必要があり、プロンプトエンジニアリングや少数例学習だけでは十分な精度が得られず、高品質な入出力例が数百件そろっている場合は、その例を使って微調整された事前学習済みモデルが適しています。事前学習済みの基盤モデルをそのまま使うだけでは、この一貫性の要件を満たせません。適切な事前学習済みモデルが存在する以上、ゼロから学習させるのは不要です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 88,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社は、大量のユーザープロンプトを処理し、詳細な応答を生成する生成AIソリューションを展開する予定です。継続的な運用コストを見積もるために、主にどの要素を評価すべきですか。",
    "options": [
      { "letter": "A", "text": "ソリューションに接続されているデータソースの数", "isCorrect": false },
      { "letter": "B", "text": "プロンプトと応答で処理されるトークンの数", "isCorrect": true },
      { "letter": "C", "text": "ソリューション内のユーザーインターフェース画面の数", "isCorrect": false },
      { "letter": "D", "text": "ソリューションにアクセスするユーザーの数", "isCorrect": false }
    ],
    "explanation": "大規模言語モデル（LLM）では、課金が一般にトークンの消費量に基づいて計算されるため、プロンプトと応答で処理されるトークンの数が、利用量に応じた主なコスト要因となります。API呼び出しや接続されたデータソース、ユーザーインターフェース画面の数は、アーキテクチャや複雑さには影響しますが、モデルの処理コストに直接影響するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 89,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "テキストベースのチケットを受け付けるカスタマーサポート業務があります。各チケットには問題の説明と顧客に関する情報が含まれており、過去の記録には解決済みチケットごとのエスカレーション結果が含まれています。\nエスカレーションの可能性が高いチケットから担当者が優先的に対応できるようにチケットの優先順位を付け、そうしたチケットについては返信文の下書きを作成するAI機能を選ぶ必要があります。\nこのうち、「チケットの優先順位付けの出力」として適切なものはどれですか。",
    "options": [
      { "letter": "A", "text": "各チケットのエスカレーションラベル", "isCorrect": false },
      { "letter": "B", "text": "各チケットのエスカレーション確率", "isCorrect": true },
      { "letter": "C", "text": "日別のエスカレーション予測件数", "isCorrect": false },
      { "letter": "D", "text": "各チケットのトピックカテゴリ", "isCorrect": false }
    ],
    "explanation": "正しいチケットの優先順位付けの出力は「各チケットのエスカレーション確率」です。確率はエスカレーションの相対的な可能性を表すため、チケットをランク付けできます。エスカレーションラベルやトピックカテゴリは、必要な相対的な可能性を示さないままチケットを分類するだけであり、日別のエスカレーション予測件数は、個々のチケットをランク付けするのではなく、全体の件数を予測するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 90,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "テキストベースのチケットを受け付けるカスタマーサポート業務があります。各チケットには問題の説明と顧客に関する情報が含まれており、過去の記録には解決済みチケットごとのエスカレーション結果が含まれています。\nエスカレーションの可能性が高いチケットから担当者が優先的に対応できるようにチケットの優先順位を付け、そうしたチケットについては返信文の下書きを作成するAI機能を選ぶ必要があります。\nこのうち、「返信文を下書きするAIの種類」として適切なものはどれですか。",
    "options": [
      { "letter": "A", "text": "分類AI", "isCorrect": false },
      { "letter": "B", "text": "予測AI", "isCorrect": false },
      { "letter": "C", "text": "生成AI", "isCorrect": true },
      { "letter": "D", "text": "テキスト分析AI", "isCorrect": false }
    ],
    "explanation": "正しい返信文下書き用のAIの種類は「生成AI」です。生成AIは、与えられた文脈に基づいて新しい自然な文章を作り出せるためです。分類AI・予測AI・テキスト分析AIは、情報を分類したり予測したり分析したりするものであり、パーソナライズされた返信文を生成することを主な目的としたものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 91,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "生成AIを使えば、どのような場面ですばやくビジネス価値を生み出せますか。",
    "options": [
      { "letter": "A", "text": "規制上のコンプライアンスに関する判断に、最終的な法務承認が必要な場合", "isCorrect": false },
      { "letter": "B", "text": "戦略的な合併に関して、機密性の高い経営幹部同士の交渉が必要な場合", "isCorrect": false },
      { "letter": "C", "text": "大量の定型的なやり取りに対して、一貫した下書きの応答が必要な場合", "isCorrect": true },
      { "letter": "D", "text": "非常に独創的なマーケティングキャンペーンに、まったく新しいブランド戦略が必要な場合", "isCorrect": false }
    ],
    "explanation": "生成AIは、大量かつ定型的なやり取りが発生し、拡張性のある一貫した下書き応答によって効率が高まる場面で、大きなビジネス価値を発揮します。戦略的なブランド構築や法務承認、経営幹部同士の交渉には、生成AIが単独で代替すべきではない人間の判断と監督が必要です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 92,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社はMicrosoft Copilotを使って顧客向けの文章を下書きしています。ユーザーからは、似たような依頼に対して応答のトーンや形式がばらついているという報告がありました。一貫性を高めるために、どのプロンプト技法を推奨すべきですか。",
    "options": [
      { "letter": "A", "text": "Copilotを利用できるユーザーを減らす。", "isCorrect": false },
      { "letter": "B", "text": "応答の最大トークン数を増やす。", "isCorrect": false },
      { "letter": "C", "text": "基盤モデルの学習済みの重みを調整する。", "isCorrect": false },
      { "letter": "D", "text": "望ましいトーンと形式の例をプロンプトに含める。", "isCorrect": true }
    ],
    "explanation": "望ましいトーンと形式の例をプロンプトに含めると、出力の見本を示すことでモデルを期待する構成やスタイルへと導けるため、一貫性が高まります。モデルの重みを調整することはプロンプトエンジニアリングの範囲では行えず、トークン数の上限を増やしても応答の長さに影響するだけで一貫性には関係しません。利用できるユーザーを制限しても、応答の質は改善しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 93,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "事前学習済みの大規模言語モデル（LLM）を微調整（ファインチューニング）するのが最も適切なのは、どのような場合ですか。",
    "options": [
      { "letter": "A", "text": "一般に公開されている情報だけで十分な場合", "isCorrect": false },
      { "letter": "B", "text": "全般的な能力を低コストで試験的に評価したい場合", "isCorrect": false },
      { "letter": "C", "text": "最小限の労力で即座に展開することが最優先である場合", "isCorrect": false },
      { "letter": "D", "text": "特定分野の専門用語を一貫して使う必要がある場合", "isCorrect": true }
    ],
    "explanation": "微調整が最も適切なのは、モデルが特定分野の専門用語や挙動を一貫して適用する必要がある場合です。即座の展開や低コストでの試験的評価は、事前学習済みモデルをそのまま変更せずに使うことに適しており、公開情報だけで十分な場合はモデルの調整自体が不要です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 94,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたは機械学習ソリューションの展開を主導しています。モデルはすでに本番環境にデプロイされています。顧客の行動が変化していく中でも、このソリューションが正確な結果を提供し続けられるようにする必要があります。どの活動を優先すべきですか。",
    "options": [
      { "letter": "A", "text": "モデルの性能を継続的に監視し、必要に応じてモデルを再学習する。", "isCorrect": true },
      { "letter": "B", "text": "予測された解約セグメントに合わせて、マーケティングキャンペーンのメッセージを定義する。", "isCorrect": false },
      { "letter": "C", "text": "モデルの出力にアクセスできるユーザーの数を増やす。", "isCorrect": false },
      { "letter": "D", "text": "モデルの性能を評価しないまま、元の学習データセットのサイズを大きくする。", "isCorrect": false }
    ],
    "explanation": "モデルの性能を継続的に監視し、必要に応じて再学習することは、機械学習のライフサイクルにおける継続的な管理・最適化のフェーズにあたり、データのパターンが変化してもモデルの精度を維持できます。マーケティングメッセージの定義は、モデル自体を維持するのではなく、モデルから得られた知見を使う下流の業務活動です。ユーザーアクセスを広げると利用は増えますが、時間の経過に伴うモデルの精度向上には対応しません。性能を評価しないまま元のデータセットを大きくしても、展開済みのモデルが引き続き有効である保証にはならず、体系立ったライフサイクル活動とはいえません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 95,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるチームが、規制関連のドキュメントを要約する生成AIアシスタントを展開しました。テストの中で、このアシスタントは元のソース資料に裏付けのない内容を応答に含めてしまうことがありました。これは生成AIのどの課題の例ですか。",
    "options": [
      { "letter": "A", "text": "自動化バイアス", "isCorrect": false },
      { "letter": "B", "text": "事実に基づかない情報の生成（ハルシネーション）", "isCorrect": true },
      { "letter": "C", "text": "学習データへの過学習", "isCorrect": false },
      { "letter": "D", "text": "スケーラビリティの限界", "isCorrect": false }
    ],
    "explanation": "事実に基づかない情報の生成（ハルシネーション）は、生成AIモデルが、もっともらしく見えるもののソースデータに裏付けられていないコンテンツを作り出すときに起こります。自動化バイアスは、ユーザーがシステムの出力に過度に依存してしまうことを指し、過学習は特定のデータセットに対するモデルの学習性能に関するものであり、スケーラビリティの限界は、コンテンツの正確さではなくシステム性能に関する課題です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 96,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "生成AIソリューションを使って、複数の部門にわたる従業員向けのポリシー概要を作成しています。一部の応答には、元のソース資料に含まれていない、作り話のような詳細が含まれてしまいます。こうした内容が作られてしまう可能性を減らすには、どのプロンプトエンジニアリングの手法を使うべきですか。",
    "options": [
      { "letter": "A", "text": "プロンプトを書くときに、より堅い言葉遣いを使う。", "isCorrect": false },
      { "letter": "B", "text": "モデルに複数パターンの要約を生成するよう求める。", "isCorrect": false },
      { "letter": "C", "text": "モデルに、できるだけ詳細な応答を提供するよう依頼する。", "isCorrect": false },
      { "letter": "D", "text": "モデルに対して、指定したソースの内容のみに基づいて応答するよう指示する。", "isCorrect": true }
    ],
    "explanation": "指定したソースの内容のみに基づいて応答するようモデルに指示すると、出力が制限され、指定された資料に応答が根拠付けられるため、事実に基づかない情報が作られる可能性を減らせます。詳細を求めると冗長にはなりますが、根拠のない内容を防ぐわけではありません。複数パターンを生成させても、信頼性ではなく出力の量が増えるだけです。堅い言葉遣いは文体に影響するだけで、事実の正しさには影響しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 97,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある小売企業は、製品やポリシーに関するオープンエンドな顧客からの質問を数多く受け取っています。社内データに基づいて、わかりやすく正確な返信をすばやく下書きできるソリューションが必要です。目標を達成するのに最適なアプローチはどれですか。複数の選択肢が目標を達成する可能性がありますが、最も適切な回答を選んでください。",
    "options": [
      { "letter": "A", "text": "会社の製品とポリシーのデータに基づいて回答する生成AIエージェント", "isCorrect": true },
      { "letter": "B", "text": "カテゴリ別に顧客の問い合わせをラベル付けする機械学習の分類モデル", "isCorrect": false },
      { "letter": "C", "text": "定義済みのFAQ応答に問い合わせを振り分けるルールベースの決定木", "isCorrect": false },
      { "letter": "D", "text": "顧客の問い合わせ傾向を表示する従来型の分析ダッシュボード", "isCorrect": false }
    ],
    "explanation": "社内データに基づく生成AIエージェントは、オープンエンドな質問に対して文脈に応じた自然な言葉で回答を生成できるため、最も適切なソリューションです。分類モデルは問い合わせを分類するだけで回答は生成せず、ルールベースの決定木は定義済みの選択肢への振り分けに限られ、分析ダッシュボードは回答ではなく傾向に関する情報を示すだけです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 98,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社は、顧客からのフィードバックを要約するAIソリューションを開発しています。学習データは主に1つの地域のフィードバックで構成されていますが、会社はグローバルに事業を展開しています。ソリューションを展開したあと、要約に他の地域の懸念が反映されていないとユーザーから報告がありました。この問題の主な原因は何ですか。",
    "options": [
      { "letter": "A", "text": "モデルに、より大きなトークン上限が必要である。", "isCorrect": false },
      { "letter": "B", "text": "モデルに対するプロンプトエンジニアリングのガイダンスが十分でない。", "isCorrect": false },
      { "letter": "C", "text": "このソリューションは取得拡張生成（RAG）を使用している。", "isCorrect": false },
      { "letter": "D", "text": "学習データが顧客ベース全体を代表していない。", "isCorrect": true }
    ],
    "explanation": "学習データは1つの地域に偏っているため、顧客ベース全体を代表しておらず、出力に偏りが生じて他の地域での精度が下がる可能性があります。プロンプトエンジニアリングは入力の明確さには影響しますが、データセットの偏りを修正するものではありません。トークン上限は出力の長さに影響するだけでデータの代表性には関係がなく、RAGが対処するのはグラウンディング（根拠付け）であって学習データの多様性ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 99,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるビジネスチームが、生成AIソリューションとルールベースの自動化システムのどちらを使うかを検討しています。生成AIの重要な特徴を把握する必要があります。生成AIをルールベースのシステムと区別する特徴はどれですか。",
    "options": [
      { "letter": "A", "text": "ルールベースのシステムは、想定されるあらゆる場面について、あらかじめロジックを手作業で定義しておく必要がある。", "isCorrect": false },
      { "letter": "B", "text": "ルールベースのシステムは、定義済みの判断経路に従って一貫した出力を生成する。", "isCorrect": false },
      { "letter": "C", "text": "ルールベースのシステムは、同じ構造化された入力に対して、毎回同じ出力を生成する。", "isCorrect": false },
      { "letter": "D", "text": "生成AIは、あらかじめ定義されたルールに頼るのではなく、大規模なデータセットから学習したパターンに基づいて応答を生成する。", "isCorrect": true }
    ],
    "explanation": "生成AIは、あらかじめ定義されたルールに頼るのではなく、大規模なデータセットから学習したパターンに基づいて応答を生成するため、柔軟で文脈に応じた出力が可能になります。一方、ルールベースのシステムは定義済みの判断経路に従い、あらゆる場面についてあらかじめロジックを手作業で定義しておく必要があり、同じ入力に対しては一貫した出力を生成します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 100,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたは、複数のシステムと依存関係が絡み合った複雑なビジネスシナリオを分析するために、Microsoft Copilotを使っています。プロンプトの有効性を高めるには、どうすればよいですか。",
    "options": [
      { "letter": "A", "text": "プロンプトを1つの文に限定する。", "isCorrect": false },
      { "letter": "B", "text": "基盤モデルの温度（temperature）を上げる。", "isCorrect": false },
      { "letter": "C", "text": "シナリオの概要だけを伝える。", "isCorrect": false },
      { "letter": "D", "text": "シナリオを、明確に定義した小さな手順に分割する。", "isCorrect": true }
    ],
    "explanation": "シナリオをより小さく明確に定義された手順に分割すると、構造化された具体的な入力によってあいまいさが減り、複雑な推論の過程でモデルを適切に導けるため、プロンプトの有効性が高まります。温度を上げると、明確さではなく応答の創造性に影響します。概要だけを伝えると出力が不十分になりやすく、プロンプトを1つの文に限定すると必要な文脈が失われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 101,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある会社は、事前学習済みモデルと微調整（ファインチューニング）済みモデルのどちらを使うかを検討しています。事前学習済みモデルと比べて、微調整されたモデルの主な特徴は何ですか。",
    "options": [
      { "letter": "A", "text": "事前学習済みモデルは、使用する前に必ずゼロから学習させる必要がある。", "isCorrect": false },
      { "letter": "B", "text": "事前学習済みモデルは、組織内部の専用データだけで学習させる。", "isCorrect": false },
      { "letter": "C", "text": "微調整されたモデルには学習データが不要で、ルールベースのロジックによって応答を生成する。", "isCorrect": false },
      { "letter": "D", "text": "微調整されたモデルには、対象となるタスクの性能を高めるために、追加でドメイン固有のデータが適用されている。", "isCorrect": true }
    ],
    "explanation": "微調整されたモデルは、一般的な事前学習済みの能力を土台にしつつ、特定のユースケースでの性能を高めるために、ドメイン固有のデータでさらに学習させたものです。事前学習済みモデルは幅広いデータセットで学習されており、そのまますぐに使用できます。ルールベースのシステムは生成モデルではなく、また事前学習済みモデルが独自の社内データだけに限定されているわけでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 102,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "文を正しく補完する回答を選んでください。Microsoft Copilot Tuningでは、教師ありの微調整（ファインチューニング）によって、特定のタスクや組織の要件に合わせて、ラベル付けされた入出力ペアで学習させることで、（　　）を適応させます。",
    "options": [
      { "letter": "A", "text": "グラウンディング（根拠付け）のソース", "isCorrect": false },
      { "letter": "B", "text": "事前学習済みモデル", "isCorrect": true },
      { "letter": "C", "text": "プロンプトテンプレート", "isCorrect": false },
      { "letter": "D", "text": "トークン化されたデータセット", "isCorrect": false }
    ],
    "explanation": "教師あり微調整は、ラベル付けされた入出力ペアで再学習させることによって事前学習済みモデルを適応させ、組織の要件に合わせた特定のタスクを実行できるようにします。グラウンディングのソースは、実行時にコンテキストとなるデータを提供するものであり、モデルの重みを変更するものではありません。プロンプトテンプレートはプロンプトの構成を導くものであり、モデル自体を再学習させるものではありません。トークン化されたデータセットは処理済みの学習データを表すものであり、適応の対象そのものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 103,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたは、Microsoft Copilotが従業員に正確な人事ポリシー情報を提供できるようにする責任を負っています。承認済みの人事ポリシーはMicrosoft SharePoint Onlineに保存されており、追加の人事コンテンツはサードパーティのシステムにあります。従業員からは、Copilotの応答に古いポリシーや未承認のポリシーの詳細が含まれることがあると報告がありました。人事に関する応答は承認済みのソースのみに基づき、各ユーザーの既存のアクセス許可を尊重する必要があります。プロンプトのたびに、Copilotが関連する承認済みの人事コンテンツを確実に取得できるようにする必要があります。何を推奨すればよいですか。",
    "options": [
      { "letter": "A", "text": "すべての人事ポリシードキュメントを使って基盤モデルを微調整する。", "isCorrect": false },
      { "letter": "B", "text": "人事関連の質問について、Copilotがパブリックなウェブコンテンツを参照できるようにする。", "isCorrect": false },
      { "letter": "C", "text": "Microsoft PurviewでCopilotのやり取りの保持期間を延ばす。", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilotのコネクタを使って、外部の人事システムを統合する。", "isCorrect": true }
    ],
    "explanation": "Microsoft Graphコネクタを使って外部の人事システムを統合すると、Copilotは既存のユーザーのアクセス許可を踏まえつつ、クエリの時点で承認済みの人事コンテンツを取得できるようになり、根拠があり、かつアクセス許可に沿った応答が可能になります。パブリックなウェブコンテンツを許可すると、承認済みのポリシーと食い違うソースが混ざってしまいます。モデルを微調整しても、最新ドキュメントのリアルタイムな取得やアクセス制御の適用はできません。保持期間を延ばしても、応答の正確さや根拠が向上するわけではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 104,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるチームは、社内の人事用語をAIアシスタントがどのように解釈し適用するかを改善するために、Microsoft Copilot Tuningを使っています。このチームは、長い例示プロンプトを毎回用意しなくても、モデル自体が会社固有の言い回しを一貫して反映するようにしたいと考えています。このシナリオにおいて、微調整されたモデルが事前学習済みモデルとどう違うかを最もよく説明しているのはどれですか。複数の選択肢が目標を達成する可能性がありますが、最も適切な回答を選んでください。",
    "options": [
      { "letter": "A", "text": "微調整されたモデルは、モデル自体を変更することなく、クエリの時点でテナントのドキュメントを取得する。", "isCorrect": false },
      { "letter": "B", "text": "事前学習済みモデルは、組織のテナントデータだけを使って、隔離された環境で学習される。", "isCorrect": false },
      { "letter": "C", "text": "事前学習済みモデルは、追加の学習なしに、ユーザーのプロンプトのたびに自らの重みを動的に書き換える。", "isCorrect": false },
      { "letter": "D", "text": "微調整されたモデルは、ラベル付けされたタスク固有のデータで学習させることで、事前学習済みモデルの重みを調整し、性能を高める。", "isCorrect": true }
    ],
    "explanation": "微調整されたモデルは、ラベル付けされたドメイン固有のデータで学習させることによって、事前学習済みモデルの重みを調整し、人事用語の適用のような特定のタスクで安定して高い性能を発揮できるようにします。クエリの時点でテナントのドキュメントを取得するという説明は、微調整ではなくグラウンディングや取得拡張生成（RAG）に当たります。事前学習済みモデルが特定の組織のテナントデータだけで学習されるわけではなく、また通常の推論の際に追加学習なしで重みが動的に書き換わることもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 105,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Azure AIの生成AIソリューションで一般的に使用されるコストモデルはどれですか?",
    "options": [
      { "letter": "A", "text": "トークン課金に基づく従量課金制。", "isCorrect": true },
      { "letter": "B", "text": "すべてのモデルを無制限に利用できる単一の月額サブスクリプション。", "isCorrect": false },
      { "letter": "C", "text": "単一モデルへの永続アクセスのための一括購入。", "isCorrect": false },
      { "letter": "D", "text": "使用状況の追跡がない、無制限利用の固定年間エンタープライズライセンス。", "isCorrect": false }
    ],
    "explanation": "Azure OpenAI Serviceなどの生成AIサービスは、入力・出力トークン数に基づく従量課金制が一般的です。これにより、コストは実際の使用量に応じて変動します。固定の月額料金や永続ライセンス、追跡のない無制限利用という考え方は、生成AIのクラウドサービスとしての性質に合致しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 106,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "AIシステムにおいて機密情報を保護するための重要なセキュリティ対策は何ですか?",
    "options": [
      { "letter": "A", "text": "AIの応答を高速化するために企業データへのオープンアクセスを許可する。", "isCorrect": false },
      { "letter": "B", "text": "保存時および転送時のデータを暗号化する。", "isCorrect": true },
      { "letter": "C", "text": "アクセス制御のない非構造化形式で機密データを保存する。", "isCorrect": false },
      { "letter": "D", "text": "統合を容易にするためにAPIキーやシークレットをプロンプトで共有する。", "isCorrect": false }
    ],
    "explanation": "基本的なセキュリティ対策は、データを保存時および転送時に暗号化することです。Azureの多くのサービスは既定で保存データを暗号化し、転送中はTLSを使用します。オープンアクセスの許可、アクセス制御のない保存、プロンプトでのシークレット共有は、いずれもデータ漏洩のリスクを高めるため適切ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 107,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "グラウンディングはAIソリューションの信頼性をどのように向上させますか?",
    "options": [
      { "letter": "A", "text": "AIの応答を検証済みのデータソースに接続することによって。", "isCorrect": true },
      { "letter": "B", "text": "元のトレーニングデータセットのサイズを増やすことによって。", "isCorrect": false },
      { "letter": "C", "text": "プロンプト作成を自動化することによって。", "isCorrect": false },
      { "letter": "D", "text": "AI出力の人間によるレビューをすべて無効にすることによって。", "isCorrect": false }
    ],
    "explanation": "グラウンディング(多くの場合、検索拡張生成(RAG)によって実現)は、企業文書やナレッジベースなど信頼できる関連データを実行時にモデルへ提供する手法です。これにより、回答は現在のデータに基づいたより事実に即した内容となり、ハルシネーションが減少します。トレーニングデータの再学習やプロンプト自動化、人間レビューの排除とは異なる概念です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 108,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある企業が求人応募の選別にAIを使用しています。インクルーシブ(包括性)の原則に最も合致する手法はどれですか?",
    "options": [
      { "letter": "A", "text": "在職期間に空白がある応募者を除外するよう、すべての応募書類を標準化する。", "isCorrect": false },
      { "letter": "B", "text": "障がいのある人々をシステムテストに含め、できるだけ広範な層にとっての使いやすさを検証する。", "isCorrect": true },
      { "letter": "C", "text": "モデルの学習に上位10%の履歴書のみを使用する。", "isCorrect": false },
      { "letter": "D", "text": "歴史的に採用率が高い地域からの応募のみをAIに処理させる。", "isCorrect": false }
    ],
    "explanation": "インクルーシブ性とは、多様な人々にとってアクセスしやすく、有用なAIシステムを設計することを意味します。障がいのある人々など、十分に代表されていない層をテストに含めることで、システムが彼らを不当に排除しないことを確認できます。在職期間による除外、上位履歴書のみでの学習、地域制限は、いずれも既存の偏りを固定化する恐れがあります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 109,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "AIが単なる技術的性能ではなく、実際にビジネス価値をもたらしているかどうかをリーダーが理解するために最も役立つ指標はどれですか?",
    "options": [
      { "letter": "A", "text": "カスタマーサービスプロセスにおける平均対応時間の短縮。", "isCorrect": true },
      { "letter": "B", "text": "AIワークロードで使用されるGPUの数。", "isCorrect": false },
      { "letter": "C", "text": "本番環境にデプロイされたモデルの総数。", "isCorrect": false },
      { "letter": "D", "text": "1日あたり生成AIモデルに送信されるプロンプトの数。", "isCorrect": false }
    ],
    "explanation": "対応時間の短縮、収益の向上、コンバージョン率の変化、エラー削減といった指標は、AIを直接ビジネス成果に結びつけます。GPU数やモデル数、プロンプト送信数といった指標は、規模や採用度を示すにすぎず、それ単独でビジネス価値を証明するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 110,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "分析とガバナンスのための統一されたデータ基盤を最もよく支援するAzureの機能はどれですか?",
    "options": [
      { "letter": "A", "text": "Azure SQL Database", "isCorrect": false },
      { "letter": "B", "text": "Azure Functions", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Fabric", "isCorrect": true },
      { "letter": "D", "text": "Azure Virtual Machines", "isCorrect": false }
    ],
    "explanation": "Microsoft Fabricは、データエンジニアリング、データサイエンス、リアルタイム分析、BIを横断する統一されたデータ基盤を備えた、エンドツーエンドの分析プラットフォームです。単一のSaaS環境でデータを集約し、ガバナンスとセキュリティを統一的に管理できます。Azure SQL DatabaseやAzure Functions、Azure Virtual Machinesは、それぞれ有用なサービスですが、全社的な統一分析・ガバナンス基盤ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 111,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "経営陣は、生成AIの導入を正当化するため利用率の高さを示したいと考えています。スポンサーは、トークン消費量、導入の障壁、不正確な出力による再作業を測定しなくても、生成AIソリューションが人手作業を削減すれば投資対効果(ROI)は自動的に証明される、と述べています。この発言は:",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "この発言は誤りです。AB-731では、トークンなどのコスト要因とROIの観点を理解することが求められており、自動化だけで価値があると見なすことはできません。また、ハルシネーションや信頼性、バイアスといった課題は、再作業を生み出したり信頼を損なったりすることでビジネス価値を損なう可能性があることも理解する必要があります。有望なユースケースであることと、証明されたビジネスケースであることは異なり、AIの価値はメリットと運用コストの両面から評価されるべきです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 112,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "企業全体のガバナンスの取り組みにAIリスク管理をどのように統合すべきですか?",
    "options": [
      { "letter": "A", "text": "サイバーセキュリティ、プライバシー、その他の企業リスクとは別に管理する。", "isCorrect": false },
      { "letter": "B", "text": "AIソリューションが本番稼働した後にのみ検討する。", "isCorrect": false },
      { "letter": "C", "text": "既存の企業リスクフレームワークとプロセスに統合する。", "isCorrect": true },
      { "letter": "D", "text": "AIモデルを提供する外部ベンダーに完全に委任する。", "isCorrect": false }
    ],
    "explanation": "効果的なAIリスク管理は、サイバーセキュリティ、プライバシー、コンプライアンス、業務リスクと並んで、より広範な企業リスクフレームワークに組み込まれるべきです。この統合的アプローチにより、すべての種類のリスクを一貫して評価・優先順位付け・報告できます。リスク管理を本番稼働後まで待つこと、AIリスクを分離して扱うこと、責任を外部ベンダーに委ねることは、いずれも適切ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 113,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "機械学習のライフサイクルが反復的であると考えられる理由は何ですか?",
    "options": [
      { "letter": "A", "text": "モデルは一度だけトレーニングされるため。", "isCorrect": false },
      { "letter": "B", "text": "データやビジネス要件の変化に応じて、モデルを再トレーニングし監視する必要があるため。", "isCorrect": true },
      { "letter": "C", "text": "モデルはデプロイ後に更新を必要としないため。", "isCorrect": false },
      { "letter": "D", "text": "モデルは一定期間しか使用できず、その後削除する必要があるため。", "isCorrect": false }
    ],
    "explanation": "機械学習のライフサイクルは、トレーニング、評価、デプロイ、監視、そして新しいデータやドリフト、ビジネス要件の変化に応じた更新・再トレーニングという継続的な反復サイクルです。AzureのMLOpsの実践はこのループを体系化し、モデルの精度と信頼性を長期的に維持します。一度だけの学習や更新不要という考え方は、この反復性と矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 114,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ポリシー文書の初稿作成に最も適したCopilotソリューションはどれですか?",
    "options": [
      { "letter": "A", "text": "Teams Copilot", "isCorrect": false },
      { "letter": "B", "text": "Outlook Copilot", "isCorrect": false },
      { "letter": "C", "text": "Word Copilot", "isCorrect": true },
      { "letter": "D", "text": "OneNote Copilot", "isCorrect": false }
    ],
    "explanation": "Word Copilotは、ポリシー文書やレポート、提案書といった文書の起草・推敲を支援するために設計されています。プロンプトや既存のコンテンツから初稿を作成し、Word内で文章を繰り返し改善できます。Teams Copilotは会議やチャットの要約、Outlook Copilotはメール対応、OneNote Copilotはメモ作成やアイデア整理に最適化されており、本格的なポリシー文書の作成には向いていません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 115,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ユーザーがMicrosoft 365 Copilotの機能を利用するために必要なものは何ですか?",
    "options": [
      { "letter": "A", "text": "Microsoft Teamsアカウントのみ。", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365サブスクリプションを伴わない単独のCopilotライセンス。", "isCorrect": false },
      { "letter": "C", "text": "ライセンスのない無料のMicrosoftアカウント。", "isCorrect": false },
      { "letter": "D", "text": "E3、E5、Business Premiumなどの対象となるMicrosoft 365ライセンス。", "isCorrect": true }
    ],
    "explanation": "Word、Excel、PowerPoint、Outlook、Teamsなどのアプリ内でMicrosoft 365 Copilotを使用するには、対象となるMicrosoft 365サブスクリプション(E3、E5、Business Standard、Business Premiumなど)と適切なCopilotライセンスが必要です。Teamsアカウントのみや無料のMicrosoftアカウント、Microsoft 365サブスクリプションを伴わない単独ライセンスでは、このエンタープライズ向けの統合機能を利用できません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 116,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "AI採用システムにおける公平性を確保するために、企業が取るべき対応はどれですか?",
    "options": [
      { "letter": "A", "text": "以前の採用判断に基づくデータをそのまま変更せずに使用する。", "isCorrect": false },
      { "letter": "B", "text": "意思決定プロセスにおいて速度を精度より優先する。", "isCorrect": false },
      { "letter": "C", "text": "現地レビューを行わずに同一モデルを全世界で適用する。", "isCorrect": false },
      { "letter": "D", "text": "採用判断におけるバイアスを検出・対処するため、システムを定期的に監査する。", "isCorrect": true }
    ],
    "explanation": "公平性の確保は継続的なプロセスです。組織はAI採用システムについて不均衡な影響を定期的に監査し、グループ間での性能を監視し、必要に応じてデータや特徴量、モデルを調整すべきです。過去の採用データをそのまま使う、速度を優先する、現地レビューなしで同一モデルを適用することは、いずれも既存の偏りを温存・拡大させる恐れがあります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 117,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "AI機能を自社で構築するか購入するかを判断する際、「購入」を選ぶべき状況はどれですか?",
    "options": [
      { "letter": "A", "text": "データが独自性が高く、非常に専門的である。", "isCorrect": false },
      { "letter": "B", "text": "長期的な差別化がカスタムモデルに依存している。", "isCorrect": false },
      { "letter": "C", "text": "自社で構築できる十分な体制を持つ大規模な内部MLチームがある。", "isCorrect": false },
      { "letter": "D", "text": "検索、分類、RAGなど標準的な機能について、迅速に価値を得る必要がある。", "isCorrect": true }
    ],
    "explanation": "検索、分類、RAGのように多くの組織で共通する標準的な機能について、迅速に価値を得たい場合は「購入」が有利です。既存のサービスや既製のソリューションを使うことで、エンジニアリングの負担を抑えてより速く展開できます。独自性の高いデータ、カスタムモデルへの長期的な依存、強力な内部MLチームの存在は、むしろ「構築」を選ぶ根拠となります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 118,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "日常的に使うツールにAIを組み込み、従業員の生産性を高めるSaaSソリューションとして最もよく説明されるMicrosoftのAI製品はどれですか?",
    "options": [
      { "letter": "A", "text": "Microsoft 365 Copilot", "isCorrect": true },
      { "letter": "B", "text": "Azure AI Foundry", "isCorrect": false },
      { "letter": "C", "text": "Azure OpenAI Service", "isCorrect": false },
      { "letter": "D", "text": "Azure Virtual Machines", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、Word、Excel、PowerPoint、Outlook、TeamsといったアプリにAIを組み込んだSaaS機能で、ユーザーが使い慣れたツールの中で直接、文書作成・要約・分析を支援します。Azure AI Foundryはカスタムアプリやエージェントの構築基盤、Azure OpenAI ServiceはAPI経由でモデルを提供する開発者向けPaaS、Azure Virtual Machinesはインフラ(IaaS)であり、いずれもエンドユーザー向けの組み込み型生産性アプリではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 119,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ビジネス変革におけるMicrosoft Foundryの役割を最もよく説明する記述はどれですか?",
    "options": [
      { "letter": "A", "text": "多様なビジネスニーズに対応する、安全でスケーラブルなAIソリューションを実現する。", "isCorrect": true },
      { "letter": "B", "text": "基本的な自動化のための既製モデルのみを提供する。", "isCorrect": false },
      { "letter": "C", "text": "消費者向けアプリケーションのみに特化している。", "isCorrect": false },
      { "letter": "D", "text": "AIモデルをオンプレミスで実行するハードウェア専用のプラットフォームである。", "isCorrect": false }
    ],
    "explanation": "Microsoft Foundryは、AIアプリケーションやエージェントを設計・構築・管理するための統一プラットフォームであり、組織がセキュアでスケーラブルなエンタープライズ級のAIソリューションを多様な業務シナリオに展開できるよう支援します。既製モデルのみに限定されるものではなく、消費者向けに限定されたものでもなく、ハードウェア製品でもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 120,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "文書から情報を抽出するために最も適したMicrosoft Foundry Toolはどれですか?",
    "options": [
      { "letter": "A", "text": "Azure Vision", "isCorrect": false },
      { "letter": "B", "text": "Azure Language", "isCorrect": false },
      { "letter": "C", "text": "Azure Document Intelligence", "isCorrect": true },
      { "letter": "D", "text": "Azure Speech", "isCorrect": false }
    ],
    "explanation": "Azure Document Intelligence(Microsoft Foundry Toolsの一部)は、フォーム、請求書、契約書、PDFなどの文書を分析し、非構造化コンテンツを構造化データへ変換するために設計されています。Azure Visionは主に画像解析、Azure Languageはテキスト分析と言語理解、Azure Speechは音声処理に特化しており、文書からのレイアウトや表の抽出には適していません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 121,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "生成AIにおけるプロンプトエンジニアリングの主な目的は何ですか?",
    "options": [
      { "letter": "A", "text": "AI処理の速度を向上させること。", "isCorrect": false },
      { "letter": "B", "text": "AIの出力の正確性と関連性を高めるよう導くこと。", "isCorrect": true },
      { "letter": "C", "text": "AIソリューションのコストを削減すること。", "isCorrect": false },
      { "letter": "D", "text": "データやガバナンスの必要性をなくすこと。", "isCorrect": false }
    ],
    "explanation": "プロンプトエンジニアリングは、モデルへの指示や文脈を工夫することで、応答をより正確で関連性の高いものにすることが主な目的です。良いプロンプトは、タスクや制約、期待するトーンをモデルが理解しやすくします。処理速度の向上やコスト削減は間接的な効果にとどまり、データやガバナンスを不要にするものでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 122,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "企業のAI戦略において、Microsoft Foundry(旧Azure AI Foundry)の主な役割は何ですか?",
    "options": [
      { "letter": "A", "text": "すべての企業データを保存し、他のデータプラットフォームを不要にする。", "isCorrect": false },
      { "letter": "B", "text": "すべての生産性ユースケースにおいてMicrosoft 365 Copilotを置き換える。", "isCorrect": false },
      { "letter": "C", "text": "カスタマイズのできない既製の消費者向けチャットボットのみをホストする。", "isCorrect": false },
      { "letter": "D", "text": "統一されたプラットフォームでエンタープライズ向けAIアプリとエージェントを構築・デプロイする。", "isCorrect": true }
    ],
    "explanation": "Microsoft Foundryは、基盤モデル、RAG、オーケストレーション機能を使用してAIアプリケーションやエージェントを構築・テスト・デプロイするための統一プラットフォームです。セキュリティ、監視、ガバナンスが組み込まれたエンタープライズ級のAIソリューション向けに設計されています。データ基盤全体を置き換えるものではなく、Microsoft 365 Copilotの生産性機能を代替するものでもなく、固定された消費者向けボットに限定されるものでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 123,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AI CoE(センターオブエクセレンス)の主な目的は何ですか?",
    "options": [
      { "letter": "A", "text": "組織全体で単一のAIベンダーを選定すること。", "isCorrect": false },
      { "letter": "B", "text": "AI導入のための中央の専門知識、標準、再利用可能な資産を提供すること。", "isCorrect": true },
      { "letter": "C", "text": "分析や自動化に取り組むすべての現場チームを置き換えること。", "isCorrect": false },
      { "letter": "D", "text": "ビジネス価値との結びつきを持たない実験的なAIプロジェクトのみを運営すること。", "isCorrect": false }
    ],
    "explanation": "AI CoEは、AI導入のための専門知識とガードレールを集約するために存在します。標準、パターン、再利用可能な資産、ガイダンスを作成し、さまざまな事業部門が全社戦略に沿いながら一貫して安全かつ効率的にAIソリューションを構築できるよう支援します。ベンダー選定や現場チームの代替、ビジネス価値と無関係な実験だけがその役割ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 124,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "検索拡張生成(RAG)を使用する主な利点は何ですか?",
    "options": [
      { "letter": "A", "text": "いかなるデータソースも不要にする。", "isCorrect": false },
      { "letter": "B", "text": "すべての既製ツールを置き換える。", "isCorrect": false },
      { "letter": "C", "text": "AIモデルがハルシネーションを起こさないことを保証する。", "isCorrect": false },
      { "letter": "D", "text": "生成AIと信頼できる企業データを組み合わせる。", "isCorrect": true }
    ],
    "explanation": "RAGは、生成AIモデルを、企業コンテンツや検索インデックスなど信頼できるデータソースからのクエリ時の検索と組み合わせます。これにより、モデルの応答を最新かつ権威あるデータに基づいて根拠付け、知識集約的なタスクにおける関連性と事実の正確性を向上させます。データソースを不要にすることや、既製ツールの代替、ハルシネーションの完全な排除を保証するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 125,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "大規模なAI展開における責任あるAIにとって最も重要な実践はどれですか?",
    "options": [
      { "letter": "A", "text": "モデルの複雑さを最大化すること。", "isCorrect": false },
      { "letter": "B", "text": "関係者の関与を減らすこと。", "isCorrect": false },
      { "letter": "C", "text": "ガバナンス、セキュリティ、規制対応を実装すること。", "isCorrect": true },
      { "letter": "D", "text": "モデルの精度のみに焦点を当て、影響を無視すること。", "isCorrect": false }
    ],
    "explanation": "大規模な責任あるAIには、ポリシー、リスク評価、セキュリティ、プライバシー保護、規制対応を含む正式なガバナンスが必要です。これにより、パイロットから全社展開へ移行する際にもAIシステムの安全性、コンプライアンス、信頼性が確保され、役割・プロセス・監督が明確になります。モデルの複雑さの最大化、関係者関与の削減、精度のみへの集中は、むしろリスクを高めます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 126,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "焦点を絞ったパイロットの実施、成果の測定、AI拡大のための再現可能なプロセスの構築を重視するドライバーはどれですか?",
    "options": [
      { "letter": "A", "text": "規制ガバナンス", "isCorrect": false },
      { "letter": "B", "text": "AI戦略と経験", "isCorrect": true },
      { "letter": "C", "text": "データガバナンス", "isCorrect": false },
      { "letter": "D", "text": "テクノロジーとデータ戦略", "isCorrect": false }
    ],
    "explanation": "「AI戦略と経験」ドライバーは、パイロットの実施方法、そこからの学び、インパクトの測定、そしてそれらを再現可能なパターンへ変換することに関するものです。実験から本番展開へとAIを拡大するためのプロセスと経験を構築することに重点が置かれます。規制ガバナンスはコンプライアンスとリスク管理、データガバナンスはデータ品質とアクセス管理、テクノロジーとデータ戦略は基盤整備が中心であり、いずれもパイロットと拡大の手法そのものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 127,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "自動意思決定に使用されるAIシステムにおける透明性の原則を支える実践はどれですか?",
    "options": [
      { "letter": "A", "text": "操作を避けるため、意思決定基準を非公開にする。", "isCorrect": false },
      { "letter": "B", "text": "AIシステムによる意思決定の仕組みについて、利用者に明確な説明を提供する。", "isCorrect": true },
      { "letter": "C", "text": "理解が難しい非常に複雑なアルゴリズムを使用する。", "isCorrect": false },
      { "letter": "D", "text": "説明責任をすべて外部ベンダーに委任する。", "isCorrect": false }
    ],
    "explanation": "透明性とは、AIシステムの影響を受ける人々が、少なくとも大まかにその仕組みや特定の判断が下された理由を理解できることを意味します。判断基準や考慮された要因、モデルの限界について明確な説明を提供することは、この原則を直接支えます。基準の非公開化、不必要な複雑さ、説明責任の外部委任は、いずれも透明性を損ないます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 128,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AI導入にビジネス領域の専門家(SME)をどのように関与させるべきですか?",
    "options": [
      { "letter": "A", "text": "すべての業務領域の専門家にデータサイエンスを学ばせ、コードを書いて機械学習モデルを訓練できるようにする。", "isCorrect": false },
      { "letter": "B", "text": "業務領域の専門家を別の業務に再教育する。AIが現在の役割を置き換えるため。", "isCorrect": false },
      { "letter": "C", "text": "業務領域の専門家がAIコパイロットやノーコードAI開発ツールを活用し、全社で影響力を広げられるよう促す。", "isCorrect": true },
      { "letter": "D", "text": "デプロイ後の予算承認のみに関与を限定する。", "isCorrect": false }
    ],
    "explanation": "業務領域の専門家は置き換えるのではなく、その力を拡張すべき存在です。AIコパイロットやローコード・ノーコードツール、AI活用のワークフローへのアクセスを提供することで、専門家はデータサイエンティストにならずとも自らの専門知識を拡大し、要件を形作り、導入を推進できます。全員をデータサイエンティスト化すること、専門家を置き換えること、関与を予算承認のみに限定することは適切ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 129,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "重大な影響を及ぼす意思決定を行うAIシステムにおいて、説明責任を確保するために不可欠な実践はどれですか?",
    "options": [
      { "letter": "A", "text": "必要な専門知識を持つ人間を意思決定の過程に関与させ続ける。", "isCorrect": true },
      { "letter": "B", "text": "人為的なミスを減らすため、すべての意思決定プロセスを自動化する。", "isCorrect": false },
      { "letter": "C", "text": "人間の介入なしにAIの出力のみに依拠する。", "isCorrect": false },
      { "letter": "D", "text": "精度が向上するのであれば、モデルが既定のポリシーを上書きすることを許可する。", "isCorrect": false }
    ],
    "explanation": "説明責任とは、意思決定とその結果に対して責任を負う人間や役割が明確に定められていることを意味します。採用、信用、医療などの重大な影響を及ぼす場面では、人がAIの推奨を疑問視し、無効化し、修正できるよう、人間がループに関与するレビューが通常必要です。意思決定の完全自動化、AI出力のみへの依拠、モデルによるポリシーの上書きは、いずれも説明責任を弱めます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 130,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある組織は、自社のAIシステムが公平でバイアスのない状態を保てるようにしたいと考えています。開発段階で組織が取るべき予防的な対策は何ですか?",
    "options": [
      { "letter": "A", "text": "システムの効率と性能の最大化のみに焦点を当てる。", "isCorrect": false },
      { "letter": "B", "text": "問題の特定をデプロイ後のユーザーからのフィードバックに依存する。", "isCorrect": false },
      { "letter": "C", "text": "AI開発プロセス全体を通じてバイアス検出と緩和を行う。", "isCorrect": true },
      { "letter": "D", "text": "柔軟性を保つため、モデルの構築方法を文書化しない。", "isCorrect": false }
    ],
    "explanation": "公平性には、問題定義からデータ収集、モデリング、評価、デプロイに至るまで、プロアクティブなバイアス検出と緩和が必要です。これには適切な公平性指標の選定、不均衡な影響のテスト、合意されたしきい値を満たすまでの反復が含まれます。効率のみへの集中、デプロイ後のフィードバックへの依存、文書化の省略は、問題を見逃したり対処を遅らせたりする原因になります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 131,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AI導入計画の主な目的は何ですか?",
    "options": [
      { "letter": "A", "text": "AIソリューションの技術アーキテクチャ図のみを文書化すること。", "isCorrect": false },
      { "letter": "B", "text": "市場に存在するすべてのAI技術を列挙すること。", "isCorrect": false },
      { "letter": "C", "text": "承認やガバナンスを経ずにAIの実験を可能にすること。", "isCorrect": false },
      { "letter": "D", "text": "AI戦略を具体的な手順、タイムライン、責任範囲に落とし込むこと。", "isCorrect": true }
    ],
    "explanation": "AI導入計画は、ビジョンと実行の間を橋渡しする役割を持ちます。高レベルのAI戦略を具体的な行動、タイムライン、担当者、リソース計画に変換し、AIの取り組みがビジネス目標に沿った、構造化され追跡可能な形で進められるようにします。アーキテクチャ図のみの文書化、市場技術の列挙、承認やガバナンスなしの実験は、計画の目的とは異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 132,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "従来型のAIと生成AIの主な違いは何ですか?",
    "options": [
      { "letter": "A", "text": "従来型のAIは自然言語プロンプトを使用するが、生成AIは使用しない。", "isCorrect": false },
      { "letter": "B", "text": "生成AIは新しいコンテンツを生成するのに対し、従来型のAIは予測や分類に重点を置く。", "isCorrect": true },
      { "letter": "C", "text": "生成AIは自動化に使用できない。", "isCorrect": false },
      { "letter": "D", "text": "従来型のAIと生成AIは、動作方法も生成物もまったく同じである。", "isCorrect": false }
    ],
    "explanation": "従来型のAIシステムは、データ内のパターンを分類・予測・検出することに設計されることが一般的です(例:解約予測、スパム分類)。一方、生成AIは学習したパターンに基づいてテキスト、画像、コードなどの新しいコンテンツを生成するために設計されています。どちらも自然言語プロンプトを使用できますし、生成AIは自動化にも利用可能であり、両者は目的・出力・用途が異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 133,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Azure Landing Zonesで環境をモダナイズする主な利点は何ですか?",
    "options": [
      { "letter": "A", "text": "ID管理の必要性をなくす。", "isCorrect": false },
      { "letter": "B", "text": "セキュリティ、ガバナンス、リソース編成を備えたスケーラブルな基盤を提供する。", "isCorrect": true },
      { "letter": "C", "text": "既存のオンプレミスアプリケーションをすべて自動的に置き換える。", "isCorrect": false },
      { "letter": "D", "text": "ポリシーや制御のない単一サブスクリプションのみをデプロイする。", "isCorrect": false }
    ],
    "explanation": "Azure Landing Zonesは、セキュリティ、ガバナンス、管理、ネットワーキング、リソース編成が組み込まれた、構造化されたスケーラブルなAzure基盤を組織に提供します。サブスクリプション、ポリシー、中核サービスの展開方法を標準化し、環境を安全かつ一貫した形で拡張できるようにします。ID管理を不要にするものではなく、オンプレミスアプリケーションを自動移行するものでもなく、制御のない単一サブスクリプションでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 134,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AIガバナンス体制の中で、集中管理されたAIインベントリが果たす役割は何ですか?",
    "options": [
      { "letter": "A", "text": "すべてのAIモデルとシステムを追跡することで、監査やコンプライアンステストを容易にする。", "isCorrect": true },
      { "letter": "B", "text": "すべてのAIシステムが規制に自動的に準拠することを保証する。", "isCorrect": false },
      { "letter": "C", "text": "専任の倫理オフィスの必要性をなくす。", "isCorrect": false },
      { "letter": "D", "text": "チームが承認なしにAIシステムをデプロイできるようにする。", "isCorrect": false }
    ],
    "explanation": "集中管理されたAIインベントリは、組織全体のAIシステム、モデル、エージェントを一元的に目録化します。これにより監査、リスク評価、コンプライアンスチェックが容易になり、「シャドーAI」の拡散を防ぎながらポリシーを一貫して適用できます。インベントリ自体が規制準拠を保証するものではなく、倫理オフィスの代替にもならず、無承認のデプロイを許すものでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 135,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "採用に使用されているAIシステムが、少数派グループの候補者を一貫して過小評価していることが報告書で示されました。この問題に対処するために取るべき直ちの対応は何ですか?",
    "options": [
      { "letter": "A", "text": "採用プロセスでのAI使用を完全に中止する。", "isCorrect": false },
      { "letter": "B", "text": "追加データを収集するため、AIシステムをより多くの部門に展開する。", "isCorrect": false },
      { "letter": "C", "text": "AIシステムのバイアスを特定し修正するための監査を実施する。", "isCorrect": true },
      { "letter": "D", "text": "規制当局が懸念を示すまで問題を無視する。", "isCorrect": false }
    ],
    "explanation": "直ちに取るべき対応は、重要な意思決定へのモデル出力の依存を一旦止め、体系的なバイアス・性能監査を実施することです。これには学習データ、特徴量、評価指標の見直しが含まれ、その後緩和策を適用し、再利用前に再検証を行います。AIの完全廃止、問題のあるまま展開を拡大すること、規制当局の指摘を待つことは、いずれも適切な直ちの対応ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 136,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AI導入を拡大するための4段階フレームワークにおける最初のステップは何ですか?",
    "options": [
      { "letter": "A", "text": "AIジャーニーをマッピングする。", "isCorrect": false },
      { "letter": "B", "text": "教育し、インスピレーションを与える。", "isCorrect": true },
      { "letter": "C", "text": "AIレディネスを評価する。", "isCorrect": false },
      { "letter": "D", "text": "できるだけ多くのユースケースに即座にAIを展開する。", "isCorrect": false }
    ],
    "explanation": "Microsoftが提唱するAI拡大のための4段階フレームワークでは、最初のステップは「教育し、インスピレーションを与える」ことです。これは、認識を高め、リーダーの意識を統一し、AIが組織にもたらせることを人々が理解できるようにすることを指します。これにより、レディネス評価やロードマップ設計に先立つ文化的・戦略的な基盤が築かれます。ジャーニーのマッピングやレディネス評価はその後のステップであり、準備のない即時展開はガバナンスのない断片的な導入を招きます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 137,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "リーダーシップ、スキル、働き方など、チームがAIを効果的に導入できる適切な環境を作ることに関するドライバーはどれですか?",
    "options": [
      { "letter": "A", "text": "AIガバナンス", "isCorrect": false },
      { "letter": "B", "text": "テクノロジーとデータ戦略", "isCorrect": false },
      { "letter": "C", "text": "組織と文化", "isCorrect": true },
      { "letter": "D", "text": "ビジネス戦略", "isCorrect": false }
    ],
    "explanation": "「組織と文化」ドライバーは、人々がAIを効果的に導入できるよう、適切な環境、リーダーシップの支援、スキル、働き方を構築することに関するものです。これには、チェンジマネジメント、学習、コラボレーション、日々の業務でのAI活用方法が含まれます。AIガバナンスはポリシーやリスク対応、テクノロジーとデータ戦略は基盤整備、ビジネス戦略は目標整合が中心であり、いずれも人と文化そのものを主眼とするものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 138,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AIの取り組みにおいて、技術チームと事業部門の担当者が協力することが有益である理由は何ですか?",
    "options": [
      { "letter": "A", "text": "技術チームはソリューションに最新・最高のAI機能を確実に搭載する必要があるため。", "isCorrect": false },
      { "letter": "B", "text": "事業部門のリーダーはソリューションのコストをできるだけ低く抑える必要があるため。", "isCorrect": false },
      { "letter": "C", "text": "ソリューションが正しく機能し、ビジネス目標を達成できるよう、関連するすべてのチームが設計・実装・継続的な保守に関与する必要があるため。", "isCorrect": true },
      { "letter": "D", "text": "協力することで、要件やガバナンスプロセスの文書化を避けられるため。", "isCorrect": false }
    ],
    "explanation": "効果的なAIの取り組みには部門横断的な協力が必要です。事業チームは業務知識と成功基準をもたらし、技術チームはアーキテクチャ、データ、エンジニアリングの専門知識をもたらします。設計、実装、運用を通じて協働することで、ソリューションが使いやすく、価値があり、保守可能なものになります。最新技術の搭載やコスト最小化、文書化の回避は協力の主目的ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 139,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "組織にとって、文書化されたAI戦略を持つことが重要である理由は何ですか?",
    "options": [
      { "letter": "A", "text": "すべてのシナリオに対して単一のAIモデルとベンダーを選定するため。", "isCorrect": false },
      { "letter": "B", "text": "チームが制約なくAIを実験できるようにするため。", "isCorrect": false },
      { "letter": "C", "text": "AIの取り組みをビジネス目標に整合させ、明確で追跡可能な計画を作成するため。", "isCorrect": true },
      { "letter": "D", "text": "AIに関する意思決定の責任を技術チームのみに限定するため。", "isCorrect": false }
    ],
    "explanation": "文書化されたAI戦略は、組織がAIの取り組みをビジネス成果に整合させ、優先事項を明確にし、意思決定を追跡可能にするのに役立ちます。どのユースケースが最も重要か、どのように提供され、成功をどう測定するかについて、リーダーが参照できる共通の基準を提供します。単一モデル・ベンダーへの固定や、制約のない実験、技術チームのみへの責任の限定は、戦略の目的とは異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 140,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Copilot Studioは組織に何を可能にしますか?",
    "options": [
      { "letter": "A", "text": "定期的な会議を自動的にスケジュールする。", "isCorrect": false },
      { "letter": "B", "text": "カスタムコパイロットを構築し、外部データソースと統合する。", "isCorrect": true },
      { "letter": "C", "text": "メールの受信ボックスを管理する。", "isCorrect": false },
      { "letter": "D", "text": "管理者ツールを使わずにユーザーのデバイス設定を直接変更する。", "isCorrect": false }
    ],
    "explanation": "Copilot Studioは、組織が独自のワークフローとデータでMicrosoft 365 Copilotを拡張したり、カスタムコパイロットを構築したりできるローコードの会話型AIプラットフォームです。プラグインやコネクタを通じて外部データソースと連携できるため、コパイロットは企業固有のシステムや知識に基づいて質問に回答したりアクションを実行したりできます。会議の自動スケジュール、メール管理、デバイス設定の直接変更は、Copilot Studioの中心的な機能ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 141,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "AI向けMicrosoft Purview Data Security Posture Management(DSPM)の主な目的は何ですか?",
    "options": [
      { "letter": "A", "text": "組織向けの新しいAI基盤モデルを学習する。", "isCorrect": false },
      { "letter": "B", "text": "AIワークロードで使用される機密データを特定し保護する。", "isCorrect": true },
      { "letter": "C", "text": "ビジネスユーザー向けにすべてのAIプロンプトを自動生成する。", "isCorrect": false },
      { "letter": "D", "text": "責任あるAIガバナンスプロセスの必要性をなくす。", "isCorrect": false }
    ],
    "explanation": "Microsoft PurviewのDSPM for AIは、組織がAIの使用状況を把握し、データリスクを特定し、CopilotやエージェントなどのAIアプリで使用される機密情報を保護できるよう支援します。インサイト、ポリシー、評価機能を提供することで、AIの大規模な導入に際してデータを保護できます。モデルの学習やプロンプトの自動生成を行うものではなく、より広範な責任あるAIプロセスの必要性をなくすものでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 142,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ポートフォリオ内でAIのユースケースに優先順位を付ける際、AB-731のガイダンスに最も合致するアプローチはどれですか?",
    "options": [
      { "letter": "A", "text": "最も声の大きいチームの意見だけに基づいてユースケースを選ぶ。", "isCorrect": false },
      { "letter": "B", "text": "技術的な新規性と最新のモデル機能のみに焦点を当てる。", "isCorrect": false },
      { "letter": "C", "text": "とにかく何らかの実験から始め、価値については後で考える。", "isCorrect": false },
      { "letter": "D", "text": "ビジネスへの影響、実現可能性、リスクでAIのアイデアに優先順位を付ける。", "isCorrect": true }
    ],
    "explanation": "AIのユースケースの優先順位付けは、期待されるビジネスへの影響、実装の実現可能性、(規制やレピュテーションを含む)リスクを考慮した体系的な取り組みであるべきです。これにより、早期に価値を生み出しつつ拡大可能な、バランスの取れたユースケース群を選定できます。声の大きさに基づく優先順位付け、技術的新規性のみへの注目、価値を考えないまま実験を始めることは、持続可能なAIロードマップの構築を難しくします。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 143,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの会社は自動ローン承認のためにAIを導入しています。優先すべき倫理的な懸念事項は何ですか?",
    "options": [
      { "letter": "A", "text": "ローン判断から人間の関与を排除するためにAIを使用すること。", "isCorrect": false },
      { "letter": "B", "text": "AIが差別的な融資パターンを再現しないようにすること。", "isCorrect": true },
      { "letter": "C", "text": "AIによるローン処理の速度を最大化すること。", "isCorrect": false },
      { "letter": "D", "text": "モデルの詳細をマーケティングチームとのみ共有すること。", "isCorrect": false }
    ],
    "explanation": "信用・融資の分野では、差別を避けるための法的・倫理的要件が強く求められます。最も優先すべき懸念は、AIシステムが過去の偏りを再現・増幅しないこと、そして人種、性別、障がいなどの保護特性にかかわらず申請者を公平に扱うことを確保することです。人間の判断の完全排除、速度の最大化、モデル詳細をマーケティングのみと共有することは、いずれもこの目的に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 144,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "生成AIにおける誤った情報やバイアスといった課題に、組織はどのように対処できますか?",
    "options": [
      { "letter": "A", "text": "ファクトチェックシステム、プロンプトエンジニアリング、ガバナンスフレームワークに投資する。", "isCorrect": true },
      { "letter": "B", "text": "これらの問題を無視し、自動化のスピードのみに焦点を当てる。", "isCorrect": false },
      { "letter": "C", "text": "既製モデルのみを使用し、いかなる設定変更も避ける。", "isCorrect": false },
      { "letter": "D", "text": "ベンダーがすべてのリスクを完全に取り除くまで、いかなるシナリオでも生成AIの利用を待つ。", "isCorrect": false }
    ],
    "explanation": "組織は、誤った情報(「ハルシネーション」)やバイアスを管理すべきリスクとして扱うべきです。これは、ファクトチェックやRAG、コンテンツフィルターといった技術的対策、適切なプロンプト設計、そしてポリシー・人間によるレビュー・責任あるAIの実践を含むガバナンスフレームワークを組み合わせることを意味します。問題を無視すること、既製モデルのみに頼ること、リスクがゼロになるまで待つことは、いずれも現実的な対応ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 145,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある事例で、学生の成功を予測するためにAIが使用されたところ、特定の背景を持つ学生が不利に扱われることが判明しました。取るべき修正対応は何ですか?",
    "options": [
      { "letter": "A", "text": "直ちにAIシステムを別の技術に置き換える。", "isCorrect": false },
      { "letter": "B", "text": "トレーニングデータとモデルを再評価してバイアスに対処する。", "isCorrect": true },
      { "letter": "C", "text": "性能に関するさらなるデータを収集するため、システムの使用を継続する。", "isCorrect": false },
      { "letter": "D", "text": "不満を避けるため、モデルの性能に関する報告をすべて無効にする。", "isCorrect": false }
    ],
    "explanation": "AIシステムが特定のグループに系統的な不利益をもたらしている場合は、偏ったデータや特徴量、不適切なラベルがないか、データとモデルの両方を監査・再評価すべきです。その上でバイアス緩和策(データの再バランス、特徴量の見直し、評価指標の変更など)を適用し、再検証してから利用を継続します。分析なしでの即時代替、現状維持での継続利用、性能報告の無効化は、いずれも問題を悪化させたり説明責任を損なったりします。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 146,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある経営幹部は、Microsoft 365 Copilot、Microsoft Copilot、Copilot Studio、Microsoft Graphはすべて利用者のAI活用を支援するという点で同じであるため、互換性のある製品として扱えると述べました。そのためこの幹部は、どのMicrosoftの機能がどの業務プロセスや拡張シナリオに適しているかを理解するよりも、試験対策は汎用的なAIプロンプトの使い方に重点を置くべきだと判断しました。この発言は:",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "この発言は誤りです。AB-731の学習ガイドは、業務プロセスやユースケースをCopilotに対応付けられるか、Copilotのバージョン間の機能差を理解しているか、Microsoft Copilot StudioやMicrosoft Graphの能力を理解しているかを具体的に測定します。また、いつ構築・購入・拡張すべきかを判断できることも求められますが、これはこれらの製品が関連してはいても互換性があるわけではないことを理解していて初めて成立します。この考え方が誤りとされるのは、製品戦略を汎用的なプロンプト利用へと単純化してしまうためです。AB-731は、複数のツールがAIを使っていると認識するだけでなく、適切なシナリオに適切なMicrosoft AIアプリやサービスを選べる、事業上の意思決定者を対象としています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 147,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "物流会社のNovaris社では、業務手順が毎週更新されています。従業員は、更新のたびにモデルを再トレーニングすることなく、現在承認されている文書に基づいた回答を受け取れるようにする必要があります。どのアプローチを推奨すべきですか?",
    "options": [
      { "letter": "A", "text": "すべてのポリシー文書でモデルをファインチューニングする。", "isCorrect": false },
      { "letter": "B", "text": "手順書ライブラリから新しい基盤モデルを学習する。", "isCorrect": false },
      { "letter": "C", "text": "Azure AI Searchを使用したRAGを利用する。", "isCorrect": true },
      { "letter": "D", "text": "検索を行わず、より長いシステムプロンプトを持つ事前学習済みモデルを使用する。", "isCorrect": false }
    ],
    "explanation": "検索拡張生成(RAG)は情報検索と生成モデルを組み合わせる手法です。Azure AI Searchは最新の手順文書から関連情報を取得し、それを生成される応答の根拠(グラウンディング)として提供できます。これにより、文書が更新されるたびにモデルを再トレーニングすることなく、最新の業務情報を活用できます。検索層は、従業員が権限のない文書を取得できないよう、セキュリティ設計も維持する必要があります。ファインチューニングや新規基盤モデルの学習は、頻繁に変化する事実情報の提供には非効率であり、検索なしの長いプロンプトでは最新文書への実際のアクセスが保証されず、裏付けのない情報が生成される恐れがあります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 148,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "物流会社のNovaris社は、各デポにおける荷物量の数値予測を必要としています。このソリューションは過去の業務データから学習し、配送パターンが変化しても精度を維持できなければなりません。推奨すべき2つのアクションはどれですか?(2つ選択してください)",
    "options": [
      { "letter": "A", "text": "過去の業務データで予測モデルをトレーニングする。", "isCorrect": true },
      { "letter": "B", "text": "RAGを使用して過去の週次レポートを検索する。", "isCorrect": false },
      { "letter": "C", "text": "出荷データの行に対して言語モデルをファインチューニングする。", "isCorrect": false },
      { "letter": "D", "text": "予測精度とデータドリフトを監視する。", "isCorrect": true },
      { "letter": "E", "text": "Microsoft 365 Copilot Chatを全デポの本番予測エンジンとして使用し、生成された週次予測をそのまま受け入れる。", "isCorrect": false }
    ],
    "explanation": "必要な成果は過去の構造化データと関連変数に基づく数値予測であるため、機械学習の予測モデルが適切です。荷物量、天候、休日、キャパシティ、人員配置、デポの特性などを特徴量として学習に使用できます。これはコンテンツ生成ではなく予測的な機械学習のシナリオです。デプロイ後も予測精度とデータの変化を監視し続けることも必要で、機械学習のライフサイクルはデータ準備や学習だけでなく、評価・本番監視・再トレーニングを含みます。RAGによる過去レポートの検索は新たな予測を計算するものではなく、言語モデルのファインチューニングは構造化された数値予測には適しておらず、Copilot Chatの生成結果を評価や監視なしに本番予測としてそのまま受け入れることは信頼性のリスクを伴います。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 149,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso の戦略チームは、新しい市場セグメントに関する長文のブリーフィングを準備しています。Web上のアナリストレポート、社内のスライド資料、会議メモから情報を集め、構造化されたレポートを作成してPowerPointに貼り付け、幹部と共有したいと考えています。コードの実行や高度な統計モデリングは不要で、根拠のある、裏付けのしっかりした調査結果だけが必要です。\nこのブリーフィングを作成する際、チームが最初に利用すべきCopilotの機能はどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365 Copilot の Researcher エージェント", "isCorrect": true },
      { "letter": "B", "text": "Microsoft 365 Copilot の Analyst エージェント", "isCorrect": false },
      { "letter": "C", "text": "エージェントを使わない標準の Copilot Chat", "isCorrect": false },
      { "letter": "D", "text": "Copilot を一切使わない、素のPowerPointテンプレート", "isCorrect": false }
    ],
    "explanation": "Researcher は、Web上の情報と社内コンテンツを組み合わせて根拠を示した構造化レポートを作成する、複雑で多段階の調査タスクに適したエージェントです。Analyst はデータ分析やグラフ作成に特化しており、標準のCopilot Chatは簡単な質問や短い要約には向いていますが、多段階の調査や引用付きレポート作成には及びません。多数の文書やWebサイトからの情報を一つの筋の通った文章にまとめたい場合は、Researcher が最適です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 150,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contoso の経営陣は、各部門でAIの試験導入が共通のルールなしに次々と立ち上がっていることを懸念しています。一部の部門は機密データに対してコパイロットを試験的に使用し、他の部門は外部のSaaS型AIツールを試しています。彼らは、さらなる拡大の前にAIガバナンスの原則を確立するために、最初に取るべき基盤となるステップについてあなたに尋ねています。\nどの対応が正しい最初の一歩を最もよく表していますか。",
    "options": [
      { "letter": "A", "text": "責任あるAIの原則と明確な所有権に基づいた、全社的なAI利用ポリシーを定める", "isCorrect": true },
      { "letter": "B", "text": "ポリシーを策定する前に、単一のAIプラットフォームを選定し、全部門にその移行を義務付ける", "isCorrect": false },
      { "letter": "C", "text": "規制当局が詳細なAI法を公表するまで、ファイアウォールで全てのAIツールをブロックする", "isCorrect": false },
      { "letter": "D", "text": "中央の監督なしに、各部門が独自にAIポリシーを作成させる", "isCorrect": false }
    ],
    "explanation": "AIガバナンスの確立は、公平性や信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、アカウンタビリティといった責任あるAIの原則を明確にし、リスクの所有者や承認プロセスを定める全社的なAI利用ポリシーから始まります。技術選定を先に行うと「ツール主導のガバナンス」に陥りやすく、全面的な遮断は学習や成長を妨げてシャドーAIを招き、部門ごとの独自ポリシーはリスク基準や責任の不整合を生みます。まず原則とポリシーを定めることが、他のすべての判断の土台になります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 151,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Works は、ノートPCとスマートフォンを頻繁に使い分ける知識労働者向けに、統一されたAIアシスタント体験を望んでいます。\nシナリオ\nリーダー層は、社員がファイルアプリ、スキャンアプリ、別のAIチャットツールという別々のツールを使い分けていることに不満を持っています。彼らはカスタムソリューションを構築するのではなく、Microsoft 365に標準化したいと考えています。\n要件:\nWebとモバイルの両方で、AIアシスタントとチャットできる単一の場所を提供する\n同じ体験からMicrosoft 365のファイルを素早く見つけて開けるようにする\n携帯電話のカメラで紙の文書を取り込み、それをチャットで利用できるようにする\nカスタムのモバイルアプリを構築・保守することは避ける\nソリューションアーキテクトは次のように提案しています。WebとモバイルでMicrosoft 365 Copilotアプリに標準化し、対象ユーザー向けにMicrosoft 365 Copilot Chatを有効化し、そのアプリをAIチャット、ファイル検索、コンテンツ作成、スキャンのための主要な入口として使うよう社員を教育する。\nこの提案は要件を満たし、Microsoft 365 Copilot Chatの機能を効果的に活用していますか。",
    "options": [
      { "letter": "A", "text": "はい。Microsoft 365 Copilotアプリは、デバイスを問わずCopilot Chat、ファイルアクセス、スキャンを統合しているため", "isCorrect": true },
      { "letter": "B", "text": "いいえ。Copilot Chatはデスクトップとブラウザのみに限定されているため", "isCorrect": false },
      { "letter": "C", "text": "いいえ。文書のスキャンはCopilot Chatと連携しない別のアプリで行う必要があるため", "isCorrect": false },
      { "letter": "D", "text": "いいえ。社員は業務シナリオにおいて、コンシューマー専用のCopilotアプリを使うべきであるため", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotアプリは、Copilot Chat、Microsoft 365ファイルへのアクセス、そしてモバイルでのスキャン機能をチャットに直結させる、AIを中心としたハブとして設計されています。Copilot Chatはブラウザだけでなくモバイルアプリでも利用でき、スキャンした内容もそのままチャットに取り込めるため、Web/モバイルを通じた単一の入口という要件を満たします。また、既存のMicrosoft 365の認証やガバナンスをそのまま活用できるため、独自モバイルアプリの構築・保守コストやリスクも回避できます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 152,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Works は、カスタマーサポート支援、営業向けコパイロット、社内ナレッジ検索など、Azure OpenAI上で複数の生成AIのユースケースを展開しています。経営陣は今後、コストと価値の両面について継続的な透明性を求めています。各事業部門とユースケースへのAI支出の割り当て、予測支出が目標を超えた際にアラートを出す予算設定、そして解決したチケット数や成約件数といったKPIを単一のROIダッシュボードで組み合わせたいと考えています。\nこれらの要件を最小限の手作業で満たす最善のアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "Azureの請求書を毎月Excelで手集計する", "isCorrect": false },
      { "letter": "B", "text": "コストの文脈を伴わないAzure Monitorのトークンログ", "isCorrect": false },
      { "letter": "C", "text": "AIの効果に関する四半期ごとのメールアンケート", "isCorrect": false },
      { "letter": "D", "text": "Power BIと連携したAzure Cost Management", "isCorrect": true }
    ],
    "explanation": "Azure Cost Managementはサブスクリプション、リソースグループ、タグ単位で詳細なコスト分析を提供し、Azure OpenAIの支出を事業部門やユースケースごとに割り当てられます。予算とアラート機能により予測支出を目標と比較して監視でき、このデータをPower BIで業務KPIと結合すれば、手作業のスプレッドシートなしにコスト・利用状況・ビジネス価値を一体で可視化できる、継続的なROIダッシュボードが構築できます。手作業のExcel集計やコンテキストのないトークンログ、アンケートだけでは、定量的な費用対効果を示すには不十分です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 153,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoの最高情報責任者(CIO)は、RAGベースのアシスタントの設計案を検討しています。あるソリューションアーキテクトが、検索コンポーネント(リトリーバー)と大規模言語モデル(LLM)がパイプライン内でどのように連携するかを説明しています。\n「RAGアーキテクチャでは、リトリーバーが関連する社内コンテンツを見つけて返し、LLMはユーザーの質問を解釈し、取得したコンテキストを使って自然言語の回答を生成する役割を担う」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "RAGでは検索と生成がそれぞれ異なる役割を担います。リトリーバーはキーワード検索やセマンティック検索、ベクター検索などを用いて関連性の高い文書やチャンクを見つけ出し、LLMはその取得済みコンテキストと元の質問を組み合わせて自然な回答を生成します。この役割分担により、データを外部に保持しながら最新の情報を使いつつ、LLMの推論力や言語能力も活かすことができます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 154,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoの財務部門は毎月数千件の仕入先請求書を処理しています。ほとんどはPDFやスキャン画像としてメールに添付され、担当者はヘッダー項目や明細行を手作業でERPシステムに再入力しています。経営陣はこれらの項目の抽出を自動化し、例外のみを人のレビューに回したいと考えています。\nこれらの請求書から構造化データを抽出してERPのワークフローに取り込むうえで、最も適したAzure AIサービスはどれですか。",
    "options": [
      { "letter": "A", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Translator", "isCorrect": false },
      { "letter": "C", "text": "Azure AI Document Intelligence", "isCorrect": true },
      { "letter": "D", "text": "Azure OpenAI", "isCorrect": false }
    ],
    "explanation": "Azure AI Document Intelligenceは、請求書やレシート、フォームといった業務文書を読み取り、取引先名、日付、合計金額、明細行などの構造化データを返すために特化して設計されています。請求書向けの事前構築済みモデルと予測可能なJSON出力を提供するため、ERPやワークフローシステムへの統合に適しており、大量の請求書を取り込み例外だけを人が確認するというContosoのニーズに最も合致します。Azure AI Searchは文書の検索・索引付けが主目的で、Translatorは言語翻訳、Azure OpenAIは抽出後のテキストに対する要約などの補助的な用途に向いています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 155,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Traders は、GitHub上のプロトタイプノートブック、Copilot Studioで構築されたエージェント、Azure AI VisionとAzure AI Searchを使う複数のカスタムWebアプリなど、複数のAI推進活動を統合しようとしています。経営陣は、各チームが次のことを行える単一のAzure環境を望んでいます。\nMicrosoftおよびパートナーのモデルを発見・比較する\nVisionやSearchなどのツールをモデルと組み合わせて、アプリケーションやエージェントを構築する\nこれらのアプリケーションを一貫してデプロイ・監視・統制する\nこれらのニーズを満たすために、アーキテクチャは______を主要なプラットフォーム層として使用すべきです。",
    "options": [
      { "letter": "A", "text": "Azure AI Vision", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "C", "text": "Azure Machine Learning のコンピューティングクラスター", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Foundry", "isCorrect": true }
    ],
    "explanation": "Azure AI Foundryは、AIアプリケーションやエージェントを構築・デプロイ・管理するための統合プラットフォームです。サードパーティも含むモデルカタログを提供し、VisionやSearchなどのツールと連携でき、デプロイ・監視・統制を一元化できます。これにより、Tailwind Tradersの分散したAI活動を集約する「ホーム」として最適です。VisionやSearchは個々の機能コンポーネントであり、Machine Learningの計算クラスターは学習・推論用のインフラに過ぎず、いずれもFoundryが提供する統合的なライフサイクル管理やガバナンスの代わりにはなりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 156,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "地域展開するリテール企業Contoso Storesは、季節的な需要の高まりに対応するカスタマーサービス対応に苦労しています。問い合わせの大半は、注文や返品、営業時間についての繰り返し質問で、担当者は社内のナレッジ記事を検索しながら回答しています。経営陣は「どこにでもAIを使う」のではなく、生成AIが拡張可能な価値を生み出せる場所を知りたいと考えています。\nこのシナリオにおいて、生成AIが拡張可能なビジネス価値を生み出す可能性が最も高いのはどこですか。",
    "options": [
      { "letter": "A", "text": "CEOの年次戦略発表のデザイン", "isCorrect": false },
      { "letter": "B", "text": "繰り返しの回答で対応できる大量のチャット・メール問い合わせへの対応", "isCorrect": true },
      { "letter": "C", "text": "四半期ごとの対面リーダーシップワークショップの実施", "isCorrect": false },
      { "letter": "D", "text": "一回限りの大型サプライヤー契約の承認", "isCorrect": false }
    ],
    "explanation": "既存のナレッジコンテンツに基づく、高頻度で繰り返しのある問い合わせは生成AIに非常に適しています。AIアシスタントは様々な表現の質問を理解し、関連情報を取得し、人間らしい回答を大規模に生成できます。これは、言語中心でパターン化された業務を自動化するという生成AIの強みを直接活かすもので、人間の担当者は複雑な例外対応や関係構築に注力できるようになります。戦略発表やワークショップ、一回限りの大型契約承認は、低頻度で高度な判断を要するため、拡張性のあるAI活用のメリットは限定的です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 157,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある組織は、Microsoft 365 Copilot、Copilot Studioのエージェント、Azure AIサービスを財務、人事、業務部門全体に拡大しています。経営層は、AIの方向性を定め、事業部門間の連携を図り、リスク姿勢を見直し、法務・セキュリティ・コンプライアンス・チェンジマネジメントに関する決定を調整する、常設の組織を必要としています。\nこの組織は____を設置すべきです。",
    "options": [
      { "letter": "A", "text": "AIチャンピオンプログラム", "isCorrect": false },
      { "letter": "B", "text": "AI評議会", "isCorrect": true },
      { "letter": "C", "text": "導入チーム", "isCorrect": false },
      { "letter": "D", "text": "Copilot利用状況レポート", "isCorrect": false }
    ],
    "explanation": "求められているのは戦略的な監督と部門横断的な連携であり、これに対応するのがAI評議会です。AI評議会は、AIの優先事項やリスク、責任あるAIの要件、組織全体の整合性を、各チームがバラバラにAIを拡大する前に扱うガバナンスの場を提供します。チャンピオンプログラムは利用者の普及活動を助け、導入チームは展開作業を支援し、利用状況レポートは測定に役立ちますが、いずれも戦略決定やガバナンスそのものを担う機関にはなりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 158,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersでは、最初のAI自動化の対象となる複数の業務プロセスを評価しています。一部のチームは従来型のルールベースRPAを提案し、他のチームは生成AIを主張しています。拡張性と自動化の観点から、生成AIが特に適したユースケースであることを示す指標を見極めたいと考えています。\n生成AIによる拡張可能な自動化の強力な候補であることを最もよく示す指標は、______の存在です。",
    "options": [
      { "letter": "A", "text": "テキストを含まない安定した数値計算のみ", "isCorrect": false },
      { "letter": "B", "text": "履歴がほとんどない、まれで専門的な判断", "isCorrect": false },
      { "letter": "C", "text": "大量の非構造化テキストと繰り返される言語タスク", "isCorrect": true },
      { "letter": "D", "text": "上級管理職による単一の承認ステップ", "isCorrect": false }
    ],
    "explanation": "メールやチケット、報告書、チャットログなど大量の非構造化テキストを扱い、繰り返しの言語パターンに従うプロセスは、生成AIによって大きく変革できます。モデルは要約・分類・文章作成・応答生成を大規模かつ同時多数のユーザーに対して行えるため、従来の自動化がルールやテンプレートなしでは苦手とする雑多な言語データに対して強みを発揮します。一方、純粋な数値計算は従来型のソフトウェアやルールエンジンの方が適しており、低頻度で専門知識に依存する判断や単一の承認ステップだけでは、生成AIによる拡張性の利点は限られます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 159,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Adventure Worksは、Microsoft環境全体でAIガバナンスを運用に落とし込む方法を計画しています。CIOは、コパイロットやエージェントごとに場当たり的な統制を設けるのではなく、共通の企業向けツールを使ってポリシーを適用し、AIリスクを監視したいと考えています。\nシナリオ\nセキュリティおよびコンプライアンス責任者は次のことを望んでいます。\nMicrosoft 365 CopilotやEntraに登録されたAIアプリなど、利用中のAIアプリ・エージェントを発見する\nAIのプロンプトと応答に、一貫した情報保護とデータ損失防止(DLP)のルールを適用する\n有害なコンテンツやジェイルブレイクの試みなど、AIの安全性リスクを監視し、問題を中央で調査する\n運用上の統制を組織の責任あるAIの原則に整合させる\n提案されたアプローチは次の通りです。\n部門横断的なガバナンス委員会が所有するAI利用レジスターと中央のAIポリシーを維持する\nMicrosoft Purviewを使ってAIアプリを発見し、データを分類し、AIのやり取りに情報保護とDLPのポリシーを適用する\nAzure OpenAIのワークロードに対し、Azure AIの安全性・監視機能(コンテンツフィルターや安全性ダッシュボードなど)を使用する\nこれらの統制を組織の原則に対応付けた指標とダッシュボードを使って、AIガバナンス委員会に定期的に報告する\nこの提案は、健全なAIガバナンスの原則に、運用統制として適合していますか。",
    "options": [
      { "letter": "A", "text": "はい。中央のポリシー、共有のデータセキュリティツール、ランタイムの安全性監視を全てのAIアプリに組み合わせているため", "isCorrect": true },
      { "letter": "B", "text": "いいえ。AIガバナンスはデプロイ前のモデルテストだけに焦点を当て、本番環境での挙動は無視すべきであるため", "isCorrect": false },
      { "letter": "C", "text": "いいえ。各コパイロットやエージェントは中央からの可視性を持たず、それぞれのアプリ内設定だけで統制されるべきであるため", "isCorrect": false },
      { "letter": "D", "text": "いいえ。運用上のAIリスクは指標やダッシュボードで監視できないため", "isCorrect": false }
    ],
    "explanation": "ガバナンスの原則は日々の統制に落とし込む必要があります。中央のAIポリシーと利用レジスター、データセキュリティ・DLP・ランタイムの安全性監視といった共有ツールを組み合わせることで、多数のAIアプリにわたる一貫した統制基盤が生まれます。これにより、個々のコパイロットやエージェントを例外的に管理するのではなく、組織全体でAIの利用状況や挙動、原則との整合性を俯瞰できるようになります。デプロイ前のテストだけに頼ったり、各アプリの個別設定に委ねたり、指標やダッシュボードを軽視したりするアプローチでは、本番環境でのドリフトや誤用、全体的なリスクの把握を見逃してしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 160,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksの経営陣は、業界カンファレンスの準備をしています。\nシナリオ\n次のことが必要です。\n外部の市場動向と社内の戦略資料、最近の顧客メモを統合して、講演者と共有できる明確なストーリーにまとめる\nその後、資料内の主要なグラフについて、基礎となる売上・パイプラインデータを深く掘り下げ、要因や異常値、「前四半期からの変化」を理解する\nアーキテクチャチームは次のパターンを提案しています。\nまずResearcherを使って、Webの知見と社内文書を組み合わせた構造化された根拠ある概要を作成する\nその後、関連データセットに対してAnalystを開き、グラフを生成し、数字の背景をより詳しく説明する\nこのCopilotエージェントへのタスクの割り当ては、ResearcherとAnalystの意図された使い方に合っていますか。",
    "options": [
      { "letter": "A", "text": "はい。まずナレーション向けにResearcherを使い、その後詳細なデータ分析にAnalystを使う", "isCorrect": true },
      { "letter": "B", "text": "いいえ。すべてをAnalystで始め、簡単にするためResearcherは避ける", "isCorrect": false },
      { "letter": "C", "text": "いいえ。標準のCopilot Chatのみを使い、専門エージェントはこのシナリオでは価値を加えない", "isCorrect": false },
      { "letter": "D", "text": "いいえ。Analystで調査概要を作成し、その後Researcherでグラフとコードを扱う", "isCorrect": false }
    ],
    "explanation": "このパターンでは、経営陣はまず市場や顧客動向について一貫した根拠あるストーリーを必要としており、これはWebと社内コンテンツを横断した多段階の調査レポートを作るResearcherの得意分野です。その物語が業績に関する具体的な疑問を生んだ時点で、Analystが基礎データセットを調べ、グラフを作り、数字の背景を説明するのに適した次のステップとなります。この順序は両エージェントの強みを活かしており、逆の順序や専門エージェントを使わない方法では、質の低下や非効率を招きます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 161,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamの経営陣は、「プロンプトエンジニアリング」を実務的に理解しようとしています。ある上級マネージャーは、Azure OpenAIにおけるプロンプトエンジニアリングは主にモデルの内部の重みを調整して新しいパターンを学習させることだと主張しています。\n「プロンプトエンジニアリングとは、主にAzure OpenAIの基礎となるモデルのパラメータや重みを調整し、モデルの挙動を変えることである」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "プロンプトエンジニアリングとは、システムメッセージや指示、例、制約といった入力テキストを注意深く設計し、固定されたモデルの挙動を導く手法です。モデルの内部の重みを変更するのではなく、コンテキストを整えることでモデルが現在のタスクに適したパターンを推論できるようにします。再学習を一切行わずに出力の関連性やトーン、安全性を改善できるため、迅速な試行と価値提供において非常に強力な手法です。モデルの重み調整と捉えることは、ファインチューニングとの混同であり、プロンプトエンジニアリングの本質である「入力の工夫によって挙動を導く」という利点を見落としています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 162,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersの法務部門は、数千件の契約書について、すべてのテキストをモデルの学習データに含めることなく「対話」したいと考えています。また、システム内で文書が更新されたら、アシスタントがすぐに新しい条項を反映することも求めています。あなたはAzure OpenAIを使ったRAGベースの設計を提案します。\nモデルをファインチューニングせずにこれらのニーズを満たすには、設計はRAGパイプラインの一部としてAzure OpenAIと______を組み合わせて使用すべきです。",
    "options": [
      { "letter": "A", "text": "法務スタッフが作成した主要条項の月次PDF要約", "isCorrect": false },
      { "letter": "B", "text": "顧客プロファイルデータのみを保存するCRMシステム", "isCorrect": false },
      { "letter": "C", "text": "契約書をBlobストレージに保存した画像ファイルのスクリーンショット", "isCorrect": false },
      { "letter": "D", "text": "チャンク化・埋め込みされた契約テキストを保存する検索インデックス", "isCorrect": true }
    ],
    "explanation": "RAGパイプラインは、通常、文章単位に分割され埋め込みによってセマンティック検索可能にされた、実際の契約テキストに対する外部インデックスに依存します。クエリ時にはその質問に最も関連するチャンクを取得し、Azure OpenAIへのプロンプトに含めます。これにより、モデルを再学習することなく最新の契約条文に基づいて回答でき、契約書の更新や追加はモデルではなくインデックスの更新だけで反映されます。人手による月次要約やCRM、インデックスのない画像だけでは、詳細な条項レベルの質問応答や最新性の確保ができません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 163,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamの最高財務責任者(CFO)は、生成AIにとって本当に重要なROI指標は「1,000トークンあたりのコスト」だけだと主張しています。これはAzure OpenAIの課金方式に基づく考え方です。AI変革リーダーとして、これが経営陣が投資を評価する正しい方法かどうかを判断する必要があります。\n「生成AIソリューションのROIを評価する際は、時間短縮や収益増加といったビジネス成果に利用状況を結び付けるのではなく、1,000トークンあたりのコスト削減のみに焦点を当てるべきである」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "1,000トークンあたりのコストは重要な効率指標ですが、ROIは支出がどのようにビジネス成果につながるかに左右されます。トークン単価が高いソリューションでも、処理時間の大幅な短縮やスループットの向上、顧客満足度や収益の増加をもたらすなら、安価な代替案よりも優れたROIを生むことがあります。単価だけを最適化すると、低価格モデルへの誘導や過度なプロンプト削減、ニーズに合わない機能不足のユースケースにつながり、採用率や品質の低下によって結果的に価値を損なう可能性があります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 164,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksは、社内IT サポート向けの生成AI搭載アシスタントを設計しています。アシスタントの能力(正確でコンテキストを踏まえた回答)とガバナンス(統制されたトーン、セキュリティ、フォールバック)の両方を最大化したいと考えています。\n要件:\n既存のナレッジ記事とチケット履歴を使って回答の根拠とする\nアシスタントが限界を明確に示し、必要に応じて確認を求めるようにする\nユーザーの好みに応じて異なるトーン(簡潔、詳細)に対応する\n基盤モデルやインフラへの変更を最小限にする\nソリューションアーキテクトは、主に構造化されたプロンプト設計への投資を提案しています。内容は次の通りです。\nシステムの役割、ガードレール、スタイルの制御を定義する\n良い回答と悪い回答のFew-shot例を含める\n取得したコンテンツを使用し、推測を避けるよう明示的に指示する\nこのアプローチは要件に合致し、生成AIの利点を効果的に活用していますか。",
    "options": [
      { "letter": "A", "text": "はい。既存モデルの挙動を制御するためにプロンプトエンジニアリングを使用しているため", "isCorrect": true },
      { "letter": "B", "text": "いいえ。これらの要件を満たせるのはモデルのファインチューニングだけであるため", "isCorrect": false },
      { "letter": "C", "text": "いいえ。プロンプトエンジニアリングではトーンやスタイルを制御できないため", "isCorrect": false },
      { "letter": "D", "text": "いいえ。生成AIは既存のナレッジソースを利用できないため", "isCorrect": false }
    ],
    "explanation": "役割、ガードレール、トーンの選択肢、例を定義した構造化されたプロンプトは、要件に直接応えます。既存コンテンツに回答の根拠を置き、不確実性を認めるよう導き、スタイルを動的に制御できます。これは基盤モデルやインフラを変更せずに、言語理解・統合・適応といった生成AIの能力を活かすものであり、ファインチューニングよりも迅速で低リスクです。実際には、トーンや取得コンテンツの活用もプロンプト設計によって十分制御可能であり、「ファインチューニングでしか実現できない」というのは誤りです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 165,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksはグローバルなフィールドサービス組織を運営しています。技術者は作業ごとに数千件の自由記述のメモと写真を添付しています。経営陣は次のことを望んでいます。(1)作業の種類を自動的に分類する、(2)よくある故障パターンを浮かび上がらせる、(3)過去の類似事例に基づいて、技術者にその場での修理提案を提供する。このソリューションは、シナリオごとにルールを手作業で書き直すことなく、地域や言語を超えて拡張できる必要があります。\nこのデータから拡張可能なビジネス価値を引き出すために最も適したアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "メモ内の特定のキーワードを確認する固定のルールエンジン", "isCorrect": false },
      { "letter": "B", "text": "技術者レポートのサンプルを毎月手作業でレビューする", "isCorrect": false },
      { "letter": "C", "text": "テキストの座標のみを抽出する従来型のOCRエンジン", "isCorrect": false },
      { "letter": "D", "text": "メモと画像を取り込み、対応策を提案する生成AIソリューション", "isCorrect": true }
    ],
    "explanation": "生成AIソリューションは、表現や言語が異なっていても自由記述のメモを理解し、要約し、パターンを特定し、類似の過去事例に基づいて次に取るべき最善の行動を提案できます。画像に対するビジョン機能と組み合わせれば、機器の種類や地域ごとにルールを手作業で作り込まずに拡張できます。固定のキーワードルールは表現の違いに弱くスケールしづらく、手作業の月次レビューはリアルタイム性がなく、座標抽出だけのOCRは意味の理解や提案生成を行えないため、いずれも大規模な洞察や即時の提案には不十分です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 166,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamは、Azure OpenAIを使って社内の「Ask HR」アシスタントを構築しています。初期のテストでは、モデルの事前学習知識とユーザーの入力だけに頼っているため、ボットの回答がFabrikamのHRポリシーに合わない一般的なものになっています。チームは、HR文書に対する検索インデックスを使う検索拡張生成(RAG)アプローチを検討しています。\nRAGの導入がこのソリューションを改善する理由を最もよく説明する利点はどれですか。",
    "options": [
      { "letter": "A", "text": "モデルをFabrikamのHRポリシーに永続的に再学習させる", "isCorrect": false },
      { "letter": "B", "text": "クエリ時に関連するHRコンテンツを取得し、プロンプトに挿入する", "isCorrect": true },
      { "letter": "C", "text": "後で手作業によりレビューするためにすべての会話を記録する", "isCorrect": false },
      { "letter": "D", "text": "アシスタントを別のAzureリージョンに移動する", "isCorrect": false }
    ],
    "explanation": "RAGアプローチは、Fabrikamの HR文書をリアルタイムで検索する取得層を追加し、最も関連性の高い抜粋をモデルのプロンプトに渡します。これにより、モデルを再学習せずに最新のポリシーに基づいて回答できます。基盤モデルは汎用のまま維持しつつ、組織固有のコンテンツに回答の根拠を置けるため、正確性と現行ルールとの整合性が向上し、文書が更新されても容易に対応できます。永続的な再学習はファインチューニングの話であり、会話の記録やリージョンの変更は回答の根拠付けそのものには寄与しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 167,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "地方銀行Contoso Financeは、今後90日間に離脱する可能性の高い顧客を予測する機械学習ソリューションを導入したいと考えています。CIOは、事業部門の関係者が開始点を理解できるように、機械学習ソリューションのライフサイクルにおける最初のステップを説明するよう依頼しています。\nMLソリューションのライフサイクルにおける最初のステップとして強調すべき活動はどれですか。",
    "options": [
      { "letter": "A", "text": "ビジネス目標と成功指標を定義する", "isCorrect": true },
      { "letter": "B", "text": "クラウドのリージョンとサブスクリプションを選択する", "isCorrect": false },
      { "letter": "C", "text": "予測モデルを学習・調整する", "isCorrect": false },
      { "letter": "D", "text": "モデルを本番APIにデプロイする", "isCorrect": false }
    ],
    "explanation": "適切に統制されたMLライフサイクルは、まずビジネス目標(例:「離脱率をX%削減する」)を明確にし、測定可能な成功指標と制約を定義することから始まります。この段階が、事業・データ・技術の関係者の目線を合わせ、どのデータを収集するか、モデルをどう評価するか、本番環境でどのトレードオフが許容されるかといった、その後のすべての工程を方向づけます。リージョン選定、モデルの学習、デプロイはいずれも、明確な問題定義がなければ正しい方向を見失うリスクのある、後続の工程です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 168,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "FabrikamのCFOは、機械学習モデルが学習・デプロイされれば「プロジェクトは完了」し、チームを他業務に再配置できると考えています。あなたは経営陣にMLソリューションのライフサイクルを説明しています。\n「エンタープライズ機械学習ソリューションのライフサイクルは、最初のモデルバージョンが本番環境にデプロイされた時点で実質的に終了する」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "デプロイは重要な節目ですが、MLライフサイクルの終点ではなく中間点です。デプロイ後もチームは性能を監視し、データやコンセプトのドリフトを確認し、インシデントを管理し、モデルを再学習・更新し、ビジネス目標や規制要件に合致しているか定期的に再評価する必要があります。デプロイを終点と捉えると、モデル品質の劣化や潜在的リスク、関係者からの信頼低下を招きます。成熟したライフサイクルには、運用・監視・継続的な改善の工程が常に含まれます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 169,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksは、予知保全のために場当たり的なノートブック運用から再現性のある本番グレードの機械学習実践へと拡大しています。\nシナリオ\n提案されたエンドツーエンドのMLライフサイクル設計を見直し、組織のニーズを満たしているかを確認するよう依頼されています。\n要件:\nデータサイエンティスト間で実験が追跡可能かつ再現可能であることを保証する\n承認済みモデルの本番エンドポイントへのデプロイを自動化する\nモデルの性能とデータドリフトを時間の経過とともに監視する\n性能が劣化した際の安全なロールバックと再学習をサポートする\nデータサイエンスリーダーは次のソリューションを提案しています。すべてのモデル学習に共有フィーチャーストアと実験追跡サービスを使用し、最良のモデルを中央のモデルレジストリに登録した後、正式な監視や再学習プロセスを設けずに、運用チームに引き渡して年1回手作業でコンテナにモデルをデプロイする。\nこの提案は、ライフサイクル要件を十分にカバーしていますか。",
    "options": [
      { "letter": "A", "text": "はい。MLライフサイクルをエンドツーエンドで完全にカバーしている", "isCorrect": false },
      { "letter": "B", "text": "はい。学習、登録、年次の再デプロイで十分である", "isCorrect": false },
      { "letter": "C", "text": "いいえ。実験追跡を取り除き、デプロイのみに集中すべきである", "isCorrect": false },
      { "letter": "D", "text": "いいえ。本番環境における重要な監視と再学習の工程が欠けている", "isCorrect": true }
    ],
    "explanation": "この提案は、ライフサイクルの前半から中盤(共有フィーチャー、実験追跡、モデルレジストリ)には対応していますが、体系的な本番監視と再学習の実装には至っていません。要件は継続的な性能・ドリフト監視、安全なロールバック、性能劣化時の再学習プロセスを明確に求めています。これらの運用面の工程がなければライフサイクルは不完全なままとなり、予知保全のようにパターンが急速に変化しうる場面では、年1回の再デプロイでは古い予測を使い続けるリスクがあります。実験追跡や共有フィーチャーは強みであり、取り除くべきなのは後半の監視・再学習の欠落です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 170,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは、Microsoft 365 Copilot、Security Copilot、Azure OpenAIアプリ、Microsoft Entraに登録されたパートナー製AIエージェントを含む、コパイロットとエージェントを展開しています。\nシナリオ\nセキュリティおよびコンプライアンス責任者は、AIが機密データにアクセスしている場所を把握し、情報保護とDLPポリシーを適用し、オーバーシェアリングやプロンプトを使ったデータ流出といったAI特有のリスクを監視する、単一の統合された方法を求めています。\n要件:\n全域でどのAIアプリ・エージェントが機密データにアクセスしているかを発見する\nAIのやり取りに対して、一貫した情報保護、DLP、コンプライアンスポリシーを適用する\n統合ダッシュボードでAI関連のデータリスクを監視・調査する\n既存のMicrosoftのID、セキュリティ、コンプライアンス投資を再利用する\nアーキテクチャチームは、Microsoft 365 Copilot、Copilot Studioのエージェント、Security Copilot、その他Entraに登録されたAIアプリをMicrosoft PurviewのData Security Posture Management for AIに統合し、そこでデータを分類・ラベル付けし、AI特有のDLPとポリシー制御を有効にし、Purviewポータルを中心にAIのデータリスク問題を監視・調査・修復することを提案しています。\nこの提案は、リスク低減と安全性のために統合されたMicrosoft AIソリューションの利点を適切に活用していますか。",
    "options": [
      { "letter": "A", "text": "いいえ。AIアプリは単一のセキュリティまたはコンプライアンスビューに統合できないため", "isCorrect": false },
      { "letter": "B", "text": "はい。DSPM for AIはAIのデータセキュリティとリスクのための中央の制御プレーンを提供するため", "isCorrect": true },
      { "letter": "C", "text": "いいえ。各AIアプリはそれぞれ独自の組み込み設定でのみ統制されるべきであるため", "isCorrect": false },
      { "letter": "D", "text": "いいえ。MicrosoftのIDとコンプライアンスツールはAIのやり取りを把握できないため", "isCorrect": false }
    ],
    "explanation": "Microsoft PurviewのData Security Posture Management for AIは、利用中のAIアプリ・エージェントを発見し、AI活動の分析を提供し、AIのやり取りに特化したDLPや情報保護ラベルなどの保護ポリシーを適用・監視できる、AIデータ利用のための中央の制御プレーンとして設計されています。MicrosoftやEntra登録済みのAIアプリをこの機能に統合することで、既存のID・セキュリティ・コンプライアンス投資を再利用しながら、AI特有の可視性と統制を獲得でき、各コパイロットやエージェントを個別に管理する必要がなくなります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 171,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "FabrikamのCOOは、社員がオフィスにいる時も移動中も、Copilot Chatという同じ概念を使えるようにしたいと考えており、モバイルで全く別のツールを学ぶ必要がないことを望んでいます。あるプロダクトオーナーは次のように主張しています。\n「Microsoft 365 Copilot Chatは、Webとモバイル版Microsoft 365 Copilotアプリの両方で統一されたチャット体験を提供するため、職場または学校のアカウントでサインインしたユーザーは、外出先でも質問や要約、文章作成ができる」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilot Chatは、ブラウザとMicrosoft 365 Copilotモバイルアプリの両方で一貫して利用できるように設計されています。職場または学校のアカウントでサインインすれば、デバイスを問わず同様の方法でCopilotとチャットし、質問や文章作成が行えるため、新しいインターフェースを覚え直さずに「どこからでも仕事ができる」環境を実現します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 172,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersの現場エンジニアは、ホワイトボードや紙のチェックリストに現場でメモを書いています。彼らは、スマートフォンからそのメモをMicrosoft 365 Copilot Chatに素早く取り込み、Copilotで要約したり、メールや作業項目に変換したりしたいと考えています。\nスマートフォンから物理的なコンテンツをCopilot Chatに取り込むには、エンジニアはモバイルアプリの______機能を利用すべきです。",
    "options": [
      { "letter": "A", "text": "リアルタイムGPS追跡", "isCorrect": false },
      { "letter": "B", "text": "デバイスコンプライアンスチェック", "isCorrect": false },
      { "letter": "C", "text": "スキャンとテキスト抽出(Lens/OCR)", "isCorrect": true },
      { "letter": "D", "text": "オフライン専用のローカルチャットボットモード", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotモバイルアプリは、Microsoft Lensを基盤としたスキャンとテキスト抽出機能を使って、写真やホワイトボード、文書からコンテンツを取り込み、編集可能なテキストに変換できます。取り込まれたテキストはCopilot Chatへの入力として使われ、要約や整理、メールやチケット記述などの構造化された出力への変換に利用できます。位置情報やデバイスコンプライアンス、オフライン専用モードは、手書きや印刷されたメモをテキスト化するという目的には寄与しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 173,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoの現場業務チームは、検査員が損傷した機器の写真を撮影できるモバイルアプリを展開しています。写真内の物体を検出し、見えているものを分類し、金属板に刻まれたシリアル番号やラベルをOCRで読み取れるAzureサービスを求めています。文書検索やアプリのライフサイクル管理はこのサービスには不要で、視覚的な理解だけが必要です。\nこの要件に最も適したAzure AIサービスはどれですか。",
    "options": [
      { "letter": "A", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Vision", "isCorrect": true },
      { "letter": "C", "text": "Azure AI Foundry", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Translator", "isCorrect": false }
    ],
    "explanation": "Azure AI Vision(Foundry Tools内のAzure Vision)は、画像解析、物体検出、OCRといった中核機能を含め、画像や動画から情報を抽出するために設計されています。これは「この画像に何が映っているかを教えて」という課題、つまり機器のプレートやラベルの文字を読み取る作業の第一候補であり、検索やアプリのオーケストレーション層は不要です。Azure AI Searchは文書の索引付けと検索、Foundryはこれらのサービスを設計・管理する統合プラットフォーム、Translatorは言語翻訳が主目的であり、いずれも物体検出やOCRそのものを担うものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 174,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "FabrikamのCOOは、生成AI投資をどこに優先すべきかを知りたいと考えています。請求書処理から1日あたり数千件のサポートチケットのトリアージまで、様々な候補を検討しています。生成AIが最大の拡張可能な価値をもたらす場面を説明する必要があります。\n「生成AIは、既存のコンテンツやデータによって支えられる、高頻度でパターン化された言語・ナレッジ業務に適用されたときに、最大の拡張可能なビジネス価値をもたらす傾向がある」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "生成AIは、問い合わせへの回答、文章の下書き、文書の要約、初稿の作成といった、頻繁に発生しパターン化された言語中心の業務を自動化・支援する場面で最も強みを発揮します。文書やチケット、過去のやり取りに知識が存在する場合、モデルはそのコンテキストから学び、大規模に一貫した出力を提供できます。この「高頻度」と「パターンの再現性」の組み合わせこそが、自動化と拡張性のメリットが積み重なる領域です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 175,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "FabrikamのCIOは、「Copilot Studioを使えば独自のコパイロットを構築できる」と耳にしましたが、それが実務上何を意味するのかよく分かっていません。この機能が組織にもたらす主要な能力を要約するよう依頼されています。\nMicrosoft Copilot Studioの中核的な能力を最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365の利用状況レポートのみを表示するダッシュボード", "isCorrect": false },
      { "letter": "B", "text": "Pythonでディープラーニングモデルを手作業で構築するための低レベルIDE", "isCorrect": false },
      { "letter": "C", "text": "Copilotやその他チャネル向けにAIエージェントを設計・テスト・公開するためのエンドツーエンドのプラットフォーム", "isCorrect": true },
      { "letter": "D", "text": "Copilotのライセンスを割り当てるためのライセンス管理ポータル", "isCorrect": false }
    ],
    "explanation": "Copilot Studioは、自然言語またはビジュアルキャンバスを使ってチームがエージェントを設計し、テストし、スタンドアロンのエージェントとして、またMicrosoft 365 Copilotに統合して公開できる、エンドツーエンドの対話型AIプラットフォームです。深いデータサイエンスや大規模なカスタムコーディングを必要とせず、ユーザーの意図を理解しアクションを実行し、ガイド付きまたは生成的な回答を返すエージェントを様々なシナリオ・対象者向けに作成することに重点を置いています。利用状況レポートやライセンス管理、低レベルのモデル構築はCopilot Studioの主目的ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 176,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "大手保険会社Contoso Insuranceは、保険範囲、更新、請求状況についての顧客からのメールを毎月数万件受信しています。担当者は、顧客ごとにわずかに異なる言い回しで同じような説明を書き直すことに多くの時間を費やしています。経営陣は、対応を支援する生成AIベースのアシスタントの導入を検討しています。\nこのシナリオに生成AIソリューションが適している理由を最もよく説明する利点はどれですか。",
    "options": [
      { "letter": "A", "text": "静的なFAQウェブページ", "isCorrect": false },
      { "letter": "B", "text": "手作業によるチケットの再割り振り", "isCorrect": false },
      { "letter": "C", "text": "自然言語による自動応答", "isCorrect": true },
      { "letter": "D", "text": "カスタムのワークフロールーティングルール", "isCorrect": false }
    ],
    "explanation": "生成AIは、様々な自然言語の質問を理解し、流暢かつ個別化された回答を大規模に生成することに優れています。このシナリオでは多くのメールが意図としては繰り返しでありながら表現が異なるため、生成AIアシスタントは各メッセージを解釈し、ポリシーに根拠を置いた回答を顧客の言語やスタイルに合わせて生成でき、人間の担当者は複雑またはセンシティブな案件に集中できるようになります。静的なFAQページやチケットの再割り振り、ワークフロールールは、回答文の作成という核心的な作業そのものを自動化するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 177,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamのサポート部門長は、「Copilot Studioを使うと、構築したボットはMicrosoft Teamsのチャット内でしか動作せず、他の場所には公開できない」と主張しています。\n「Copilot Studioのエージェントは、Teamsのチャット内でのみ使用可能であり、他のチャネルやMicrosoft 365 Copilotには公開できない」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "Copilot Studioのエージェントはマルチチャネルで利用できるように設計されています。デモ用Webサイトやカスタムウェブサイト、その他のチャネル、さらにはMicrosoft 365 Copilotにも公開できるため、Teams、SharePoint、Copilot Chatなど使い慣れたアプリ内に表示させることができます。この柔軟性は主要な利点の一つであり、単一のエージェントを一貫した挙動とガバナンスのもとで複数の入口から再利用できます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 178,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、注文状況の確認、サービスシステムでのケース作成、Dynamics 365でのレコード更新を、単一のCopilotの会話の中からすべて行えるカスタムエージェントを求めています。この種のエンドツーエンドな統合を可能にするCopilot Studioの機能について尋ねられています。\nCopilot Studioのエージェントが外部システムを呼び出し、業務プロセスをオーケストレーションできるようにするには、設計は主に______に依存すべきです。",
    "options": [
      { "letter": "A", "text": "外部呼び出しを行わない静的なテキストプロンプト", "isCorrect": false },
      { "letter": "B", "text": "アプリ間の手作業によるコピー&ペースト", "isCorrect": false },
      { "letter": "C", "text": "チャットに添付されたローカルのCSVファイル", "isCorrect": false },
      { "letter": "D", "text": "APIやフローを呼び出すコネクタとプラグインアクション", "isCorrect": true }
    ],
    "explanation": "Copilot Studioは、コネクタとプラグインアクションを使ってエージェントをエンタープライズシステムに接続でき、APIの呼び出しやPower Automateフローの実行、他サービスとの連携を一つの会話の中で行えます。これにより、エージェントは質問に答えるだけでなく、チケットの作成やレコードの更新、リアルタイムデータの取得といった実際のアクションを実行できるようになり、業務シナリオにおけるCopilot Studioの中核的な価値となります。静的なプロンプトや手作業のコピー&ペースト、添付のCSVファイルでは、リアルタイムかつ堅牢な業務システム連携は実現できません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 179,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "シナリオ\nAdventure Worksは、グローバルなコンタクトセンター向けの音声対応サポートエージェントを構築したいと考えています。単純なIVRメニューを超え、発信者を理解し、口座情報を確認し、複雑な問題を人に引き上げられる対話型の体験を提供したいと考えています。\n要件:\n電話回線やDTMFを含む、自然言語チャットと音声に対応する\nMicrosoft 365、Dynamics 365、外部APIなど複数のデータソースに接続する\n固定メニューだけでなく、生成AIを使って回答案やフローを作成する\n社内スタッフ向けに同じエージェントをMicrosoft 365 Copilotにも公開する\nアーキテクチャチームは次のソリューションを提案しています。Microsoft Copilot Studioで対話フローとトピックを設計し、音声と電話対応を有効化し、バックエンドシステム向けのコネクタとプラグインアクションを構成し、エージェントをコンタクトセンターのチャネルとMicrosoft 365 Copilotの両方に公開する。\nこの提案は、要件を満たすためにCopilot Studioの機能を適切に活用していますか。",
    "options": [
      { "letter": "A", "text": "いいえ。Copilot Studioは音声や電話対応を全く扱えないため", "isCorrect": false },
      { "letter": "B", "text": "はい。Copilot Studioはエンタープライズデータに接続する、マルチチャネルで音声対応のエージェントを構築できるため", "isCorrect": true },
      { "letter": "C", "text": "いいえ。Copilot Studioは分析とレポートのみを提供し、エージェントは提供しないため", "isCorrect": false },
      { "letter": "D", "text": "いいえ。エージェントをMicrosoft 365 Copilotに公開することはサポートされていないため", "isCorrect": false }
    ],
    "explanation": "Copilot Studioは、自然言語を使い、業務データやツールに接続し、複数のチャネルに展開できるエージェントを構築するためのAIエージェントプラットフォームとして設計されています。音声とテレフォニーのシナリオにも対応しており、発信者が対話的にやり取りしながら、裏側でコネクタやアクションを呼び出せます。同じエージェントをMicrosoft 365 Copilotにも公開できるため、スタッフは既存の統合ロジックをそのまま使い慣れたアプリ内で利用できます。音声対応ができない、分析のみしか提供しない、Microsoft 365 Copilotへの公開ができないといった主張は、いずれもCopilot Studioの実際の機能性と矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 180,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoは規制の厳しい業界で事業を展開しており、複数のチームが様々なパブリックAIツールを試しています。CISOは、データ漏洩や一貫しないログ記録、機密データに触れているAIアプリの一元的な可視性の欠如を懸念しています。統合されたMicrosoft AIソリューションへの移行が、イノベーションを維持しながらリスクを実際にどのように低減するのかを尋ねています。\n統合されたMicrosoft AIソリューションを採用することのリスク低減の利点を最もよく示すアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "誓約書に署名すれば、各チームが任意のパブリックAIツールを選べるようにする", "isCorrect": false },
      { "letter": "B", "text": "ファイアウォールで生成AIへのアクセスをすべて遮断し、リスクを排除する", "isCorrect": false },
      { "letter": "C", "text": "Entra、Defender、Purviewによって統制されたMicrosoft AIサービスに標準化する", "isCorrect": true },
      { "letter": "D", "text": "すべての企業データを外部AIベンダーのテナントにエクスポートする", "isCorrect": false }
    ],
    "explanation": "Microsoft AIスタック(Microsoft 365 Copilot、Azure OpenAI、Copilot Studioベースのエージェントなど)をMicrosoft Entra、Defender、Purviewで統制することで、メールやファイル、アプリに既に適用しているのと同じID管理、アクセス制御、情報保護、監査の統制をAIにも適用できます。これにより「シャドーAI」を減らし、AIが機密データをどこで使っているかを一元的に可視化し、DLPや機密ラベルといったポリシーを散在する多数のツールを追いかけるのではなく一箇所で定義・監視できます。各チームの自由な選択や全面遮断、外部テナントへのデータ移動は、いずれも断片化やガバナンスの欠如、規制上のリスクを招きます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 181,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamの取締役会は、職場アカウントでMicrosoft 365 Copilotや他のMicrosoft AIアプリを使用することで、データの保護方法が変わるのかを理解したいと考えています。あるシニアアーキテクトは次のように述べています。\n「社員が職場アカウントでMicrosoft 365 Copilotを使用する場合、プロンプトと応答は、ExchangeやSharePointなど他のMicrosoft 365ワークロードと同じエンタープライズグレードの契約条件、テナント分離、暗号化モデルのもとで保護される」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "エンタープライズ向けのCopilot体験は、Microsoft 365の他の部分と同じセキュリティ・コンプライアンスの枠組みを継承するように設計されています。プロンプト、応答、参照内容はテナント内の顧客データとして扱われ、テナント分離、転送時・保存時の暗号化、組織のコンプライアンス統制の対象となります。情報保護とDLPのポリシーも適用され、ラベルやアクセス制御、保持の決定がCopilotのシナリオにも引き継がれます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 182,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、Azure OpenAIを使って複数の業務用コパイロットを構築しています。CISOは、手作業のレビューだけに頼らず、有害または不適切なコンテンツが生成または受け入れられるリスクを低減する組み込みの方法を求めています。\n統合されたMicrosoft AIソリューションの一部として、プロンプトと応答における有害なコンテンツを検出・軽減するには、設計は主に______に依存すべきです。",
    "options": [
      { "letter": "A", "text": "すべてのプロンプトに対する人手によるレッドチーミング", "isCorrect": false },
      { "letter": "B", "text": "各ユーザーのデバイスにインストールされたブラウザ拡張機能", "isCorrect": false },
      { "letter": "C", "text": "すべてのログを月次でオフライン書き出ししてレビューする", "isCorrect": false },
      { "letter": "D", "text": "Azure OpenAIの組み込みコンテンツフィルタリングと不正使用監視", "isCorrect": true }
    ],
    "explanation": "Azure OpenAIのエンドポイントには、暴力、ヘイト、自傷、性的なコンテンツなどの有害カテゴリーに対してプロンプトと生成結果を分類し、定義済みの基準を超えた応答をブロックまたは修正できる、サービスレベルの安全性システムが組み込まれています。このフィルターはすべての呼び出しに対してインラインで動作するため、同じデプロイを使う全アプリケーションに対して、スケーラブルかつ一貫した第一の防御線を提供し、中央で監視・調整することができます。人手によるレッドチーミングやブラウザ拡張機能、月次のログレビューは、リアルタイム性やカバレッジの点でこれに代わることはできません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 183,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamのデータチームは、どのCopilotエージェントを業務ユーザーに推奨するかを検討しています。プロダクトオーナーは次のように主張しています。\n「大きな表を調べたり、コードを書いたり、グラフを作成したい時はいつもResearcherを使い、引用付きの長い複数ソースの調査レポートが欲しい時はAnalystを使うべきだ」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "この主張は役割が逆になっています。Analystはデータに特化したエージェントであり、データセットの調査やグラフの生成、複雑なデータ上の問いに取り組むためのコード実行まで行えるように構築されています。一方、Researcherは文書やWebを横断する多段階の調査を行い、引用付きの構造化レポートを作成することに適しています。この誤った対応付けをユーザーに教えると、混乱を招き、ツール選択を誤らせることになります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 184,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは、取締役会の前に経営幹部がMicrosoft 365 Copilotをどのように使うべきかを計画しています。リーダーたちは、外部の市場知見と社内の業績データを組み合わせ、根拠を示したブリーフィング文書、いくつかの主要なグラフ、明確な論点を持って会議に臨みたいと考えています。時間はほとんどなく、多くのツールを使い分けたくありません。\n効率的にこの結果を得るために、ResearcherとAnalystをどのような順序で使うべきですか。",
    "options": [
      { "letter": "A", "text": "常にAnalystから始め、Researcherは専門的な学術レポートにのみ使う", "isCorrect": false },
      { "letter": "B", "text": "標準のCopilot Chatのみを使い、ResearcherとAnalystは避けて簡単にする", "isCorrect": false },
      { "letter": "C", "text": "Analystで長文の調査概要を作成し、その後Researcherでグラフとコードを扱う", "isCorrect": false },
      { "letter": "D", "text": "まずResearcherでナレーションと根拠を作成し、その後深いデータの疑問が出てきた時にAnalystを使う", "isCorrect": true }
    ],
    "explanation": "このフローでは、経営幹部はまず市場と自社に関する一貫した根拠あるストーリーを必要とします。Researcherは、Webと社内コンテンツを統合した構造化された引用付きの概要を作成するのに適したツールです。その物語が業績に関する具体的な疑問(「なぜこの地域は成長したのか」「マージンの変化を引き起こしている要因は何か」)を浮かび上がらせた時点で、データセットを調べ、グラフを作り、パターンを説明するのにAnalystが次の適切なステップとなります。この順序は、両エージェントの強み(Researcherは概要、Analystは数値)を活かしています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 185,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、業務スタッフ向けにAzure OpenAI搭載の社内アシスタントを運用しています。パイロットのフィードバックは非常に良好ですが、利用コストは当初の予測より約40%高くなっています。社員にとっての価値を高く保ちながら、支出を減らしたいと考えています。\nAzure OpenAIの利用コストを下げながらROIを改善するための、最も効果的な最初のステップは______することです。",
    "options": [
      { "letter": "A", "text": "リクエストごとにモデル呼び出しを追加する", "isCorrect": false },
      { "letter": "B", "text": "より大きなコンテキストウィンドウを使用する", "isCorrect": false },
      { "letter": "C", "text": "プロンプトから不要なテキストを取り除く", "isCorrect": true },
      { "letter": "D", "text": "応答の詳細なログ記録を有効にする", "isCorrect": false }
    ],
    "explanation": "システムプロンプト、ユーザープロンプト、取得コンテンツから冗長なテキストを取り除くことは、呼び出しごとのトークン数を直接減らし、即座にコストに影響します。このようなプロンプトと取得内容の最適化は、不要な情報を取り除きながら必須の指示とコンテキストを維持するため、応答の明瞭性と一貫性を改善することも多く、知覚される価値を損なわずに無駄な消費を削減する、低リスクで効果の高い最適化です。モデル呼び出しの追加やコンテキストウィンドウの拡大はむしろトークン消費を増やし、詳細なログ記録自体はトークン消費を直接削減しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 186,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamの人事チームは、ポリシー、契約、FAQに関する社内の「検索して質問する」体験を構築したいと考えています。あるソリューションアーキテクトは、アドホックな文書チャンクを使ってAzure OpenAIを直接呼び出す代わりに、Azure AI Searchでコンテンツを索引付けし、検索拡張生成(RAG)のためにAzure OpenAIと組み合わせるべきだと述べています。\n「長期的に使われる社内ナレッジのシナリオでは、Azure OpenAIの前段にAzure AI Searchを置き、プロンプトだけに頼らず、索引付けされた社内コンテンツにモデルの回答の根拠を置くべきである」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "エンタープライズのナレッジシナリオでは、Azure AI Searchが大量かつ多様なコンテンツを索引付けし、クエリ時に最も関連性の高い抜粋を取得する堅牢な方法を提供します。Azure OpenAIと組み合わせることで、取得された抜粋がプロンプトに渡され、モデルは組織固有のコンテキストに基づいて回答します。このパターンは、専用の検索・取得層なしにAzure OpenAIへ任意のチャンクを送るよりもスケールしやすく、最新の文書との整合性を保ち、幻覚(ハルシネーション)を減らします。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 187,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは30カ国以上で事業を展開しており、顧客が母国語でメールやチャットを利用できるようにしたいと考えています。新しいソリューションは、製品名に関する用語をカスタマイズできるオプション付きで、言語間の高品質なテキストと文書の翻訳を提供する必要があります。音声は別チームが担当します。\nこの要件を満たすために、アーキテクチャは主に______に依存すべきです。",
    "options": [
      { "letter": "A", "text": "Azure OpenAI", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "C", "text": "Azure AI Speech", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Translator", "isCorrect": true }
    ],
    "explanation": "Azure AI Translatorは、多数の言語間でのテキストと文書のニューラル機械翻訳のために特化して設計されています。シンプルなテキストAPIと文書翻訳の両方をサポートし、カスタム翻訳モデルを使った用語のカスタマイズも可能です。チャットやメールの多言語ワークフローが主な要件である場合、これが最適な選択肢です。生成モデルも翻訳できますが、Translatorの方が翻訳品質・言語対応・文書処理に特化しており、Search(検索)やSpeech(音声)はそれぞれ別の目的のためのサービスです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 188,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Adventure Worksは、場当たり的なAI実験から戦略的なAIプログラムへの移行を目指しています。\nシナリオ\n複数の事業部門が小規模なパイロットを構築していますが、ほとんどで採用率が低いままです。よくある不満として、「AIが余計な仕事に感じる」「自分の役割にどのシナリオが推奨されるか分からない」「各チームが異なるツールを購入している」といった声があります。リーダー層は、さらにパイロットに資金を投じる前に、最も重要な採用の障壁に対処したいと考えています。\n変革推進オフィスは次のことを提案しています。役割別に推奨ユースケースを示す全社的なAIプレイブックを作成する。事業部門内にAIチャンピオンネットワークを設置する。優先度の高い対象者向けの実践的な研修とオフィスアワーに資金を提供する。新しいパイロットを、全社AIポリシーに紐づく中央のAI利用レジスターに登録することを義務付ける。\nこの提案は、主にどの採用の障壁に対処するために設計されていますか。",
    "options": [
      { "letter": "A", "text": "連携したチェンジマネジメント、イネーブルメント、中央からの指針の欠如", "isCorrect": true },
      { "letter": "B", "text": "モデル学習のためのGPUや高性能コンピューティング能力の不足", "isCorrect": false },
      { "letter": "C", "text": "すべてのAIハードウェアとネットワーキングのための単一のグローバルベンダーの欠如", "isCorrect": false },
      { "letter": "D", "text": "実験的なモデルアーキテクチャのための専用研究ラボの欠如", "isCorrect": false }
    ],
    "explanation": "提案されている施策(AIプレイブック、チャンピオンネットワーク、研修、中央レジスター)はいずれも典型的なチェンジマネジメントとイネーブルメントの手段です。これらは、業務にAIをどう活かせるかの具体例、助けてくれる現場のアドボケート、組織全体にわたる一貫したガードレールを人々に提供することを目的としています。これは「AIを何に使えばいいか分からない」「チームごとに勝手なことをしている」といった、中央からの指針とチェンジマネジメントの弱さという典型的な症状に直接対処するものです。シナリオにはインフラやベンダー、研究ラボに関する課題は示されておらず、問題は行動面・組織面のものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 189,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは自動車保険の請求処理プロセスを再設計しています。\nシナリオ\n現在、顧客はスキャンした請求書フォームを提出し、車両損傷の写真をアップロードし、コンタクトセンターに電話して事故の状況を説明します。査定担当者はすべてを手作業で読み、請求の概要と判断を文章にまとめます。経営陣はこれを統一されたAI支援フローへと刷新したいと考えています。\n要件:\n構造化・準構造化の請求フォームから主要データを自動抽出する\n損傷写真を分析してトリアージと不正検知を支援する\n請求者からの録音された電話を文字化・要約する\n査定担当者に請求概要案と推奨される次のアクションを提供する\nこれらの要件を満たし、カスタムの機械学習開発を最小限に抑える、Azure AIサービスの組み合わせはどれですか。",
    "options": [
      { "letter": "A", "text": "Azure OpenAIのみ", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Document Intelligence、Azure AI Vision、Azure AI Speech、Azure OpenAI", "isCorrect": true },
      { "letter": "C", "text": "Azure AI TranslatorとAzure AI Speechのみ", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Searchのみ", "isCorrect": false }
    ],
    "explanation": "Azure AI Document Intelligenceは請求フォームから構造化フィールドと表を抽出し、Azure AI Visionは損傷写真のパターンや異常を分析し、Azure AI Speechは請求者の電話をテキストに文字化し、Azure OpenAIはこれらの出力を基に一貫した請求概要と査定担当者向けの推奨アクションを生成します。各サービスをそれぞれ最も得意な領域で使うことで、カスタムモデリングを最小限に抑えたエンドツーエンドのフローが実現します。Azure OpenAI単体ではOCR・画像分析・音声文字化を大規模かつ高精度に処理できず、TranslatorやSpeechのみ、Searchのみでは要件の一部しか満たせません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 190,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "FabrikamのCTOは、「Azure AI Foundry」が単なるもう一つのモデルエンドポイントではないことを事業関係者に説明しようとしています。運営委員会に対し次のように述べています。\n「Azure AI Foundryは、個々のAIサービスごとに別々のポータルやツールを使うのではなく、モデルを発見し、AIアプリケーションやエージェントを構築・テストし、デプロイを管理し、継続的に監視するための統合された環境をAzure上に提供する」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Azure AI Foundryは、AIアプリケーションのライフサイクル全体のための統合プラットフォームとして位置づけられています。モデルカタログから選定し、アプリケーションやエージェントを設計・テストし、VisionやSearchといったサービスを組み込み、本番にデプロイし、そのソリューションを一箇所で管理・監視できます。これにより、複数の独立したツールにまたがる分断を減らし、チームはAIアプリケーションの構築と運用に集中できるようになります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 191,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoは、Azure OpenAIベースのナレッジアシスタントの30日間のパイロットを実施しました。ユーザー数はまだ少ないにもかかわらず、Azureの請求額は予測を大きく上回っています。AI変革リーダーとして、予想外のコンピュートコストを最も直接的に説明する要因を尋ねられています。\nAzure OpenAIの料金を理解するために、まず分析すべきコスト要因はどれですか。",
    "options": [
      { "letter": "A", "text": "リクエストごとに処理される総トークン数(プロンプト+完了)", "isCorrect": true },
      { "letter": "B", "text": "アクセス権を持つ指名ユーザー数", "isCorrect": false },
      { "letter": "C", "text": "リージョンの公表されている稼働率SLA", "isCorrect": false },
      { "letter": "D", "text": "文書リポジトリのストレージ冗長性", "isCorrect": false }
    ],
    "explanation": "Azure OpenAIの利用料金は、主に各呼び出しで処理されるトークン数(プロンプトである入力と完了である出力の両方)によって決まります。システムプロンプトが冗長であったり、取得処理が大きな文書チャンクを持ち込んだり、ユーザーが長い質問を送信すると、ユーザー数が少なくてもリクエストあたりの総トークン数が急増し、コストを押し上げます。シナリオ別・呼び出し別のトークン量を分析することで、コスト要因を直接把握でき、プロンプトの簡潔化やより良い取得戦略、より費用対効果の高いモデル選定といった具体的な最適化の手がかりが得られます。アクセス権を持つユーザー数や稼働率SLA、ストレージ冗長性は、実際の呼び出し量やトークン消費そのものには直接影響しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 192,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "グローバル展開するリテール企業Northwind Storesは、スマートな店舗検査を導入しています。店舗スタッフはモバイルアプリで棚やエンドキャップの写真を撮影します。このソリューションは、必要な商品が存在するかを自動検出し、陳列数を数え、同じ画像内の小さな価格ラベルやプロモーションタグも読み取る必要があります。大規模な文書群の索引付けや検索は不要です。\nこの視覚解析の主要な構成要素として、アーキテクトはどのAzure AIサービスを使用すべきですか。",
    "options": [
      { "letter": "A", "text": "Azure AI Search", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Vision", "isCorrect": true },
      { "letter": "C", "text": "Azure AI Foundry", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Translator", "isCorrect": false }
    ],
    "explanation": "Azure AI Vision(Foundry Tools内のAzure Vision)は、画像解析、物体検出、OCRを一つのサービスで提供し、アプリが各写真から商品を検出・カウントし、ラベルの文字を読み取れるようにします。画像や映像から豊富な視覚情報を抽出することに特化しており、店舗検査のシナリオに合致します。Azure AI Searchは索引付けられたコンテンツの検索を行うものであり、アップロードされた写真に対する物体検出やOCRは行いません。Foundryはこれらを設計・デプロイ・管理する統合プラットフォームであり、Translatorは言語翻訳が目的で、視覚解析の代替にはなりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 193,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、需要予測のための標準的な機械学習ライフサイクルの段階を整理しています。次のステップが挙げられています。\nビジネス上の課題と成功指標を定義する\n過去の売上データを収集・クリーニングする\n選定したモデルをデプロイし、計画システムと統合する\n性能を監視し、必要に応じて再学習する\nこのライフサイクルの説明を完成させるには、欠けているステップは______であるべきです。",
    "options": [
      { "letter": "A", "text": "すべての過去データをアーカイブする", "isCorrect": false },
      { "letter": "B", "text": "企業ロゴをデザインする", "isCorrect": false },
      { "letter": "C", "text": "モデルを学習・評価・選定する", "isCorrect": true },
      { "letter": "D", "text": "追加のオフィススペースを調達する", "isCorrect": false }
    ],
    "explanation": "データの収集とクリーニングの後に続く主要なライフサイクルのステップは、候補モデルを学習させ、定義済みの指標に対して評価し、業務上の制約のもとで最も性能の良いモデルを選定することです。このモデル選定のステップを終えてから初めて、デプロイと統合に進むのが理にかなっています。ライフサイクルは、問題定義からデータ準備、モデルの実験と選定、そしてデプロイ・監視・反復へと続きます。データのアーカイブ、ロゴデザイン、オフィススペースの調達は、いずれもMLライフサイクルの技術的・運用的な工程とは無関係です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 194,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、社員向けに「会社について何でも聞ける」質問に答える生成AIアシスタントを構築しています。このソリューションには、PDF、Webページ、データベースレコードを索引付けでき、クエリ時にAzure OpenAIが関連する文章に根拠を置けるよう、ベクター検索とハイブリッド検索をサポートする取得層が必要です。\nこの要件を満たすために、アーキテクチャは取得層として主に______を使用すべきです。",
    "options": [
      { "letter": "A", "text": "Azure AI Vision", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Translator", "isCorrect": false },
      { "letter": "C", "text": "Azure AI Foundry", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Search", "isCorrect": true }
    ],
    "explanation": "Azure AI Searchは、ファイル、Webページ、テーブルといった多様なコンテンツを索引付けし、全文検索、セマンティック検索、ベクター検索を含む強力な取得APIを提供するように構築されています。Azure OpenAIのようなモデルが、生成前に大規模な社内コーパスから適切な抜粋に根拠を置く必要があるRAGスタイルのアーキテクチャにおいて、取得層として自然な選択肢です。Visionは画像解析、Translatorは言語翻訳が目的であり、Foundryはこれらを統合する開発・管理環境であって、Searchの中核的な索引付けと検索機能そのものを代替するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 195,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは、現場エンジニア向けの技術ナレッジポータルを刷新したいと考えています。\nシナリオ\nエンジニアは次のことを行う必要があります。\nマニュアル、トラブルシューティングガイド、構成図を横断して検索する\n詳細を確認したい時は文書そのものを開く\n会話形式の質問(「このアラームはモデルXでよく発生するのはなぜか」)をして、根拠のある回答を得る\n最終的に、Azure AI Foundryで構築されたエージェント内でも同じ体験を利用できるようにする\n要件:\n複数のリポジトリから数千件の文書と画像を索引付けする\nRAGシナリオのためにキーワードとベクターの両方の取得をサポートする\nコンピュータビジョンを使って図や写真からタグやテキストを抽出し、検索を改善する\n統合されたAzure環境でRAGアプリとエージェント全体を構築・管理する\nアーキテクチャチームは次の設計を提案しています。\nAzure AI Visionを使って図や写真にOCRと画像解析を行い、テキストとタグを生成する\n全文書とVisionから得たメタデータをAzure AI Searchに索引付けし、全文検索、セマンティック検索、ベクター検索を可能にする\nAzure AI Foundryを使って、Azure OpenAIとAzure AI Searchを連携させ、対話体験を設計し、RAGベースのアシスタントを複数チャネルにデプロイ・管理する\nこの提案されたAzure AIサービスの組み合わせは、要件に合致していますか。",
    "options": [
      { "letter": "A", "text": "いいえ。Visionが検索をすべて代替すべきであるため", "isCorrect": false },
      { "letter": "B", "text": "いいえ。Foundryは RAGスタイルのアプリケーションをホストできないため", "isCorrect": false },
      { "letter": "C", "text": "はい。Visionがコンテンツを強化し、Searchが取得を担い、Foundryがエンドツーエンドのアプリをオーケストレーションするため", "isCorrect": true },
      { "letter": "D", "text": "いいえ。Searchはパブリックな Web検索のみを対象とし、社内の非公開データには使えないため", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは、技術図面や写真からテキストと視覚的な特徴を抽出するのに適しており、それを文書のメタデータとして付加できます。Azure AI Searchはその強化されたコンテンツを索引付けし、RAGのためのキーワードおよびベクターベースの取得を提供する適切なエンジンです。Azure AI Foundryはその上に位置し、Azure OpenAIとAzure AI Searchを接続し、プロンプトやフローを設計し、根拠付けを構成し、アシスタントをアプリやエージェントとして複数チャネルにデプロイするための統合環境です。この3つのサービスは要件にきれいに対応しています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 196,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Fabrikamの取締役会は、AIリスクに関する文書を検討しています。あるシニアアーキテクトは次のように述べています。\n「AIガバナンスはリスクベースであり、すべてのAIユースケースを同じリスクプロファイルとして扱うのではなく、公平性、信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、アカウンタビリティといった責任あるAIの原則に根ざしているべきである」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "成熟したAIガバナンスは、すべてのAIワークロードが同等ではないことを認識しています。メールの件名を提案するモデルは、信用、採用、安全性に関わる判断を行うモデルほどリスクが高くありません。ガバナンスは明確な責任あるAIの原則から始まり、その上でリスクベースの視点を適用することで、影響や害の大きいユースケースにはより深いレビューと強力な統制、より緊密な監視を課すべきです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 197,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Tradersは、本番稼働前に各プロダクトチームが完成させるべきAIポリシーのテンプレートを作成しています。このテンプレートには、各AIワークロードについて所有権、データ、リスクを明確にすることをチームに義務付ける、必須項目が一つ必要です。\n適切なAIガバナンスの実践に合わせるために、このテンプレートはチームに______を維持し、定期的に更新することを求めるべきです。",
    "options": [
      { "letter": "A", "text": "すべてのユーザーがこれまでに任意のAIツールに入力したすべての個別プロンプトの一覧", "isCorrect": false },
      { "letter": "B", "text": "AIによる見込まれる生産性向上を謳うマーケティングスライド", "isCorrect": false },
      { "letter": "C", "text": "各ソリューションの目的、所有者、データ、リスク評価を記録するAI利用レジスター", "isCorrect": true },
      { "letter": "D", "text": "すべてのモデル学習実行で使用されたハイパーパラメータの一覧", "isCorrect": false }
    ],
    "explanation": "AI利用レジスター(インベントリ)は、各ソリューションの目的、事業責任者、技術責任者、データソース、影響を受けるユーザー、リスク評価を記録する中心的なガバナンス資産です。これを最新の状態に保つことで、セキュリティ・リスク・コンプライアンスの各チームは、AIがどこで使われているか、各ワークロードがどれほど重要か、問題が発生した際に誰が責任を持つかを把握できます。個別プロンプトの一覧やマーケティングスライド、ハイパーパラメータのカタログは、所有権やリスクを明確に伝えるものではなく、組織レベルのガバナンス資産としては不十分です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 198,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "地方銀行Contoso Financeは、マーケティング、業務、人事にわたって10件の個別のAIパイロットを実施してきました。多くのパイロットは有望なデモを示しましたが、どれも本番環境には至っていません。レビューのワークショップで、すべてのパイロットが明確なビジネス成果ではなく「クールな技術」から始まり、誰も事前に成功指標に合意していなかったことが判明しました。各チームはさらなる投資を正当化するのに苦労しています。\nContosoのAIの進展を最も遅らせている根本的な障壁はどれですか。",
    "options": [
      { "letter": "A", "text": "最新の基盤モデルへのアクセスが限られている", "isCorrect": false },
      { "letter": "B", "text": "明確なビジネス成果と測定可能な成功指標の欠如", "isCorrect": true },
      { "letter": "C", "text": "チェンジマネジメントとコミュニケーションへの過剰投資", "isCorrect": false },
      { "letter": "D", "text": "初日からの規制コンプライアンスへの過度な注力", "isCorrect": false }
    ],
    "explanation": "AIの取り組みが具体的なビジネス成果や合意された成功指標ではなく「クールな技術」から始まると、ユースケースの優先順位付けや資金確保、価値の証明が難しくなります。その結果、パイロットは停滞しがちです。リーダーはROIへの道筋が見えず、チームはソリューションが機能しているか、拡大する価値があるかを説明できません。この不明瞭な価値のストーリーは、AI導入における最も一般的な障壁の一つです。最新モデルへのアクセス不足やチェンジマネジメントへの過剰投資、コンプライアンスへの過度な注力は、このシナリオの説明には当てはまりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 199,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "FabrikamのCIOは、安全なAIプラットフォームを導入し、数千人の社員にアクセス権を付与しましたが、日々の利用状況は予想よりはるかに低いままです。インタビューでは、社員は「出力をまだ信用できない」「AIの利用が監査され、自分に不利に使われるかもしれない」と心配しており、「どの業務でAIの利用が許可されているのか分からない」と話しています。\nこの状況が最もよく示す、よくある採用の障壁はどれですか。",
    "options": [
      { "letter": "A", "text": "オフィス拠点における企業Wi-Fiの接続範囲の不足", "isCorrect": false },
      { "letter": "B", "text": "スタッフ向けのAIツールやライセンスの不足", "isCorrect": false },
      { "letter": "C", "text": "低い信頼、不明確なガイドライン、弱いチェンジマネジメント", "isCorrect": true },
      { "letter": "D", "text": "従来型メインフレームのバッチ処理との連携の悪さ", "isCorrect": false }
    ],
    "explanation": "ここではツールやライセンスは既に存在していますが、社員は信頼や心理的安全性、明確な指針を欠いています。彼らは許可されたシナリオに確信を持てず、自分の利用方法がどう見られるかを心配しています。これは技術的な制約ではなく、コミュニケーションの弱さ、ポリシーの不明確さ、チェンジマネジメントの不足という社会・組織的な障壁です。Wi-Fiの接続範囲やメインフレームとの連携は、この状況の根本原因である人の不安とルールの混乱とは無関係です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 200,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Tradersは、多くのAI実証実験(PoC)が本番環境に至らない理由を検証しています。CIOは次のように述べています。「我々のチームは印象的なデモを作れますが、こうしたソリューションに信頼できる、統制されたデータを大規模に取り込むことに苦労しています。すべてのプロジェクトが、データアクセス、クリーニング、セキュリティの作業をゼロから個別に交渉することになっています。」\nこの課題は主に______に関連する障壁です。",
    "options": [
      { "letter": "A", "text": "現場スタッフのAI研修への参加意欲", "isCorrect": false },
      { "letter": "B", "text": "モデル選定とハイパーパラメータ調整", "isCorrect": false },
      { "letter": "C", "text": "オフィスの不動産とデスク共有ポリシー", "isCorrect": false },
      { "letter": "D", "text": "データの準備状況、ガバナンス、プラットフォームの基盤", "isCorrect": true }
    ],
    "explanation": "各AIユースケースがデータアクセス、データ品質、系統管理、セキュリティの問題をそれぞれ独立して解決しなければならない場合、それは共有されたAI対応のデータとガバナンス基盤が存在しないことの表れです。この「データの準備状況とプラットフォーム」のギャップは、AIをパイロットの先へ拡大する際によくある障壁の一つであり、チームは個別には概念実証ができても、繰り返し安全に本番化することができません。研修参加意欲やモデル選定、オフィスの不動産政策は、このシナリオで示されているデータとガバナンスの摩擦とは無関係です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 201,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "プロフェッショナルサービス企業Contoso Advisoryは、提案書、ナレッジベースの記事、プロジェクト報告書に関する質問に答える社内の「Ask the Firm」アシスタントを構築したいと考えています。あるソリューションアーキテクトは次のように述べています。\n「このような自社文書に対するエンタープライズQ&Aでは、Azure AI Searchが、コンテンツを索引付けし、全文検索、セマンティック検索、ベクター検索をサポートする取得層として機能し、それを使ってAzure OpenAIの応答に根拠を持たせるべきである」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Azure AI Searchは、多様な社内コンテンツを索引付けし、全文検索、セマンティック検索、ベクター検索のAPIを提供するように設計されています。検索拡張生成のパターンでは、SearchがContosoのコーパスから関連する抜粋を取得し、それがAzure OpenAIへのプロンプトに根拠として渡されます。これはまさに、社内ナレッジアシスタントにおいてAzure AI Searchが意図された役割です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 202,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは産業用ポンプを製造しており、現場エンジニア向けの診断アシスタントを求めています。\nシナリオ\nエンジニアは次のことができる必要があります。\nモバイルデバイスから、ポンプの銘板や目視できる損傷の写真をアップロードする\nトラブルシューティングガイド、過去のインシデント報告、技術マニュアルを横断して検索する\n会話形式で「なぜ」「どうすれば」といった質問をし、根拠のある回答を得る\n標準的なガバナンスのもとで、単一のAzure環境でこの体験全体を実行・監視する\nアーキテクチャチームは次の設計を提案しています。\nAzure AI Visionを使って銘板のOCRとアップロードされた写真の損傷パターン分析を行う\n文書とVisionの出力をAzure AI Searchでホストされるインデックスに取り込み、全文検索とベクター検索を可能にする\nAzure AI Foundryのエージェントとして対話型アシスタントを構築・運用し、Azure OpenAIを根拠付けの層としてAzure AI Searchに接続する\nこのAzure AIサービスの組み合わせは要件に合致していますか。",
    "options": [
      { "letter": "A", "text": "いいえ。Azure AI Visionは機器の銘板からテキストを読み取れないため", "isCorrect": false },
      { "letter": "B", "text": "いいえ。Azure AI SearchはRAGシナリオのためのベクターまたはハイブリッド検索をサポートできないため", "isCorrect": false },
      { "letter": "C", "text": "はい。Visionが視覚的理解を提供し、Searchが取得を担い、Foundryがエンドツーエンドのアシスタントをオーケストレーションするため", "isCorrect": true },
      { "letter": "D", "text": "いいえ。Azure AI Foundryはカスタムモデルの学習専用であり、エージェントの管理はできないため", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは損傷の分析に加え、シリアル番号やモデルIDといった画像内のテキストも抽出できます。Azure AI Searchはマニュアルや報告書、Visionから得たメタデータを索引付けし、アシスタントの取得層として全文検索とベクター検索を提供できます。Azure AI Foundryは、エージェントを組み立て、Searchやモデルへ接続し、デプロイと監視を管理するための統合環境として機能し、すべての要件を満たします。Visionにはテキスト抽出のためのOCR機能が組み込まれており、Azure AI Searchはベクター・全文・ハイブリッド検索を明確にサポートしており、FoundryはAIアプリやエージェントのライフサイクル全体を管理する「エージェント工場」として位置づけられているため、いずれの否定的な主張も誤りです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 203,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoのプロダクトマーケティングチームは、新しい業界への参入に関する「実施/非実施」の判断資料を準備しています。Web上のアナリストレポート、社内の営業資料、最近の顧客インタビュー、過去の受注・失注分析から情報を集めた、深く多様なソースにまたがる概要資料が必要で、見出しと引用付きの構造化されたレポートとしてPowerPointに貼り付けて共有したいと考えています。複雑なデータモデリングは不要で、役員レビューに持ち込める説得力のある調査が必要なだけです。\nこの作業の出発点として使うべきCopilotエージェントはどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365 CopilotのAnalystエージェント", "isCorrect": false },
      { "letter": "B", "text": "標準のCopilot Chat", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365 CopilotのResearcherエージェント", "isCorrect": true },
      { "letter": "D", "text": "Create", "isCorrect": false }
    ],
    "explanation": "Researcherは、Webソースと業務コンテンツを組み合わせ、構造化された根拠ある(引用付きの)レポートを作成する、複雑で多段階の調査タスクのためのエージェントです。意思決定者が読み、吟味するような長文の概要や判断資料を作成することが目的である場合に最適です。Analystは構造化データの深い分析に重点を置き、標準のCopilot Chatは簡単な質問や短い要約には向いていますが、同等の深さと構造を持つ多段階調査は行えません。Createはビジュアルやデザインなどの作成物の生成が目的であり、多数の文書やサイトから情報を統合する厳密なレポート作成には向いていません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 204,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、社内ポリシーに関する質問に答える生成AIアシスタントを試験導入しています。初期のフィードバックでは、回答は流暢だが時に論点がずれていたり、重要なルールが欠落していることがあります。あなたは、モデルを変更せずにプロンプトを改善することで、この問題の多くを解決できると説明しています。\nアーキテクチャをほとんど変更せずに回答の質を改善するには、プロンプトエンジニアリングの次の取り組みが最も効果的です。______に焦点を当てること。",
    "options": [
      { "letter": "A", "text": "クラスターへのGPUの追加", "isCorrect": false },
      { "letter": "B", "text": "明確な役割と制約を持つプロンプトの書き直し", "isCorrect": true },
      { "letter": "C", "text": "別のAzureリージョンへのアプリの移行", "isCorrect": false },
      { "letter": "D", "text": "すべての応答を一文に短縮すること", "isCorrect": false }
    ],
    "explanation": "モデルの役割、タスク、制約(例:「提供されたポリシーテキストのみを使って回答する」「情報が不足している場合は確認を求める」など)を明確に定義した構造化されたプロンプトは、出力の質に強く影響します。何をすべきで何をすべきでないかを明示するようにプロンプトを書き直すことで、論点のずれを減らし、重要なルールが含まれる可能性を高めることができ、インフラの変更は一切不要です。GPUの追加は処理速度を改善するだけで回答の関連性や正確性には寄与せず、リージョンの移行は回答の質に直接影響せず、応答の強制的な短縮は正確性や網羅性を損なうおそれがあります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 205,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoのマーケティングディレクターは、ブラウザでMicrosoft 365 Copilot Chatを使ってキャンペーンの状況を確認し、コンテンツの下書きを作成していますが、それを「単なる検索ボックス」だと考えています。職場アカウントとCopilotライセンスで使用する場合、実際には何のためのツールなのかを知りたいと考えています。\nブラウザ版Microsoft 365 Copilot Chatの業務ユーザーにとっての主要な能力を最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "テナント全体のライセンスと課金設定の変更", "isCorrect": false },
      { "letter": "B", "text": "WebとワークのデータからAIチャットを使って要約し、コンテンツを作成する", "isCorrect": true },
      { "letter": "C", "text": "Azureの仮想マシンとネットワークの直接管理", "isCorrect": false },
      { "letter": "D", "text": "承認なしで大量のマーケティングメールを送信する", "isCorrect": false }
    ],
    "explanation": "ブラウザ版のMicrosoft 365 Copilot Chatは、ユーザーが質問をしたり、文書を要約したり、コンテンツを作成したりできる中心的なAIアシスタントとして機能します。Copilotの権限と職場アカウントがあれば、Web上の情報と組織のデータ(ファイル、メール、会議など)の両方を活用できるため、複数のアプリを行き来せずにコンテキストを取得し、作成物を生成できます。ライセンスや課金の変更、仮想マシンの管理、承認なしでの一括メール送信は、Copilot Chatの機能ではなく、それぞれ管理ポータルや既存のメール・コンプライアンス統制に属します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 206,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamの業務リーダーは、倉庫イベントの大規模なCSVファイルをMicrosoft 365 Copilotにアップロードし、「ピッキングエラーにはどのようなパターンがあるか」「どの拠点が異常値か」「平日と週末の業績の違いを説明するグラフを見せてほしい」といった質問をしたいと考えています。同僚は次のように提案しています。\n「そのような構造化データ分析には、データセットに対して仮想データサイエンティストのように振る舞うよう調整されているため、ResearcherよりもAnalystが適した出発点である」\nこの説明は正しいですか、誤りですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Analystは、Microsoft 365 Copilot内でデータに特化したエージェントであり、仮想のデータアナリストまたはデータサイエンティストのように振る舞います。ファイルを取り込み、パターンを浮かび上がらせ、可視化を作成し、数字の背景を説明するなど、構造化データを扱うために設計されています。対照的に、Researcherは文書やWebを横断した多段階の調査とレポート作成に調整されており、表形式データの実践的な定量的探索には向いていません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 207,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersの財務管理者は、エクスポートされたExcelファイルを使って予算と実績のパフォーマンスを理解したいと考えています。Microsoft 365 Copilotアプリにファイルを添付し、「異常なコストセンターを見つける」「四半期ごとの主要なトレンドをプロットする」「支出調整に関する『もし~なら』という質問をする」ことを望んでいます。長文の調査レポートは不要で、提供したデータの対話的な分析だけが必要です。\nこのシナリオをサポートするために、Microsoft 365 Copilotの______エージェントを主に使用すべきです。",
    "options": [
      { "letter": "A", "text": "Researcher", "isCorrect": false },
      { "letter": "B", "text": "標準のCopilot Chatのみ", "isCorrect": false },
      { "letter": "C", "text": "Create", "isCorrect": false },
      { "letter": "D", "text": "Analyst", "isCorrect": true }
    ],
    "explanation": "Analystは、添付されたファイルを取り込み、データを調査し、グラフを作成し、パターンや異常値を説明する、データセットを直接扱うために設計されたエージェントです。予算と実績のファイルを掘り下げたい財務管理者にとって、数字に焦点を当てた仮想データアナリストのように振る舞うAnalystが最も適した出発点です。Researcherは文書やWebを横断する多段階調査向け、標準のCopilot Chatは軽い分析はできても専用のデータ分析ワークフローは持たず、Createはコンテンツや画像の生成が目的で、スプレッドシートからの「もし~なら」の質問への回答には向いていません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 208,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksは、複数の社内文書リポジトリと地域にわたって、製品、保証、トラブルシューティングに関する質問に答える、顧客向けのサポートコパイロットを設計しています。\nシナリオ\nチームは、常に最新の承認済みコンテンツを参照し、既存のユーザー権限を尊重しながら、基盤モデルを変更しない単一のチャット体験を望んでいます。\n要件:\n回答は複数の社内リポジトリからの最新コンテンツに根拠を置く必要がある\n応答には、元の文書への引用またはリンクを含める必要がある\nコンテンツへのアクセスは、Microsoft Entraベースの権限と文書レベルのセキュリティを尊重する必要がある\nチームは基盤モデルのファインチューニングを避け、運用上の負荷を最小限にしたい\nアーキテクトは、RAGパターンを用いたAzure OpenAI On Your Dataの使用を提案しています。関連するすべてのドキュメントをAzure AI Searchに索引付けし、Microsoft Entraのグループに紐づくセキュリティフィルターを適用してユーザーがアクセス許可のあるコンテンツだけを見られるようにし、引用機能を有効にしてコパイロットが元文書へのリンク付きの根拠ある回答を提示できるようにする。\nこの提案されたソリューションは、要件に合致し、RAGを適切に活用していますか。",
    "options": [
      { "letter": "A", "text": "いいえ。RAGは使用前にすべての文書でモデルを再学習する必要があるため", "isCorrect": false },
      { "letter": "B", "text": "いいえ。RAGは複数のリポジトリを統合したり、ユーザーごとのアクセスルールを適用したりできないため", "isCorrect": false },
      { "letter": "C", "text": "はい。RAGは許可された最新のコンテンツを検索し、それを使って引用付きの回答の根拠とするため", "isCorrect": true },
      { "letter": "D", "text": "いいえ。RAGは生成モデルを単純なキーワード検索エンジンに置き換えるため", "isCorrect": false }
    ],
    "explanation": "Azure OpenAI On Your Dataは、Azure OpenAIのデプロイをAzure AI Searchのような索引付けされたストアに接続することで、RAGパターンを実現します。複数のリポジトリのコンテンツはチャンク化・埋め込み化され、セキュリティメタデータと共に格納されます。クエリ時には、ユーザーがアクセス権を持つ文書だけが取得され、モデルに渡され、元ソースへの引用付きの回答が生成されます。これにより、根拠付け、セキュリティ、引用、ファインチューニングの回避という要件をすべて満たしながら、運用の複雑さも管理可能な範囲に収まります。RAGは再学習の代わりにクエリ時の取得を使う点でファインチューニングと異なり、Microsoft Entraのグループなどのクレームにもとづくセキュリティフィルターによって複数リポジトリの統合とユーザーごとのアクセス制御の両方を実現でき、LLMを置き換えるのではなく拡張するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 209,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、BIチームを待たずに、現場マネージャーが自分自身で一部の分析を行えるようにしたいと考えています。どのCopilot体験から始めるべきかについての指針を標準化する予定です。\nマネージャーがデータセットを素早く調べ、グラフを生成し、データ内のパターンについて「なぜ」という質問をできるようにするには、Copilotの______エージェントを使用すべきです。",
    "options": [
      { "letter": "A", "text": "Researcher", "isCorrect": false },
      { "letter": "B", "text": "標準のCopilot Chatのみ", "isCorrect": false },
      { "letter": "C", "text": "Analyst", "isCorrect": true },
      { "letter": "D", "text": "Create", "isCorrect": false }
    ],
    "explanation": "Analystは熟練したデータアナリストのように振る舞い、データセットを取り込み、トレンドを浮かび上がらせ、可視化を作成し、数字の意味を平易な言葉で説明できます。主な目標が「このデータが何を示しているか」を理解することである場合、Analystが適切な出発点です。Researcherは文書やWebコンテンツを横断する多段階調査とレポート作成に重点を置いており、表形式データセットの実践的な探索には向いていません。標準のCopilot Chatは要約や下書き作成はできても、データに関するAnalystほどの専門的なワークフローや分析の深さは持たず、Createはビジュアルやマーケティングコンテンツなどの作成物生成が目的であり、対話的なデータ分析をリードするものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 210,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "正誤問題\n次の記述は正しいか、誤りか。\n「Researcher は、構造化されたデータセットが既にあり、そこからグラフや統計比較を実行したい場合に最も適しており、一方 Analyst は、Web上の情報と社内の作業コンテンツを組み合わせて物語形式のレポートを作成する長文のリサーチ プロジェクトに適している。」",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "正解は B です。この記述は Analyst と Researcher の役割を入れ替えています。Analyst は添付ファイルを基に表を分析し、グラフを作成し、指標を比較するデータアナリストのように機能するエージェントであり、Researcher は Web と作業コンテンツを統合して引用付きの構造化されたレポートを作成する長文リサーチ向けのエージェントです。両者の役割を逆に説明すると、専門エージェントを使い分ける利点が損なわれます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 211,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Works は、以下の要件を満たすサプライヤー向けチャット体験を求めています。\n社内の調達ポリシーと契約データを使って質問に回答できる\nWeb ポータルおよび場合によってはモバイル アプリからアクセスできる\nプロンプト、ログ、バックエンド システムとの統合を厳密に管理できる\nこれらの要件に最も適したアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft Copilot for Microsoft 365 のライセンスを増やし、サプライヤーに Teams を使用するよう案内する", "isCorrect": false },
      { "letter": "B", "text": "Viva Topics を使用して、SharePoint 内だけでナレッジ カードを表示する", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Copilot for Security を有効化してサプライヤーのアクセスを監視する", "isCorrect": false },
      { "letter": "D", "text": "Azure OpenAI を使用し、社内データソースと統合したカスタム チャット ソリューションを構築する", "isCorrect": true }
    ],
    "explanation": "Azure OpenAI を使用したカスタム チャット ソリューションにより、Adventure Works は社内の調達ポリシーや契約データに基づいて回答を生成し、バックエンド システムと統合したサプライヤー向けインターフェースを構築できます。このアプローチならプロンプト、テレメトリ、アクセス パターン、配信チャネル(Webとモバイル)を細かく制御でき、シナリオの要件に合致します。Copilot for Microsoft 365 は社内従業員向けの生産性機能が中心であり、Viva Topics は対話型の生成AI体験を提供せず、Copilot for Security はセキュリティ運用に特化しているため、いずれも要件を満たしません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 212,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "AI変革リーダーは経営幹部に次のように説明しています。\n「機械学習は、十分な履歴データがあり、問題が少数の手書きルールでは対応しきれないほど複雑または変化しやすいパターンや予測を伴う場合に、最も価値を発揮する。」\nこの記述は正しいですか?",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "この記述は正しいです。機械学習は、入出力の関係が複雑でノイズが多く、変化し続けるようなデータの豊富なシナリオに適しています。大規模で壊れやすいルールセットを維持する代わりに、モデルがデータから直接パターンを学習し、挙動の変化に応じて再学習できるため、多くの予測・分類タスクに向いています。誤り(B)とすると、機械学習が複雑でデータの豊富な問題に特に適していないことを意味してしまい、需要予測、レコメンデーション、不正検知、異常検知など実際の活用実績と矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 213,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "経営幹部チームにモデルの選択肢を説明しています。ファインチューニングされたモデルを、事前学習済みのベースモデルをそのまま使う場合と比べてどういう意味か尋ねられました。\nファインチューニングされたモデルを最もよく表す選択肢はどれですか?",
    "options": [
      { "letter": "A", "text": "一般的なデータで学習され、多くのタスクにそのまま使用される大規模モデル", "isCorrect": false },
      { "letter": "B", "text": "ベースモデルをドメイン固有の例でさらに学習させたモデル", "isCorrect": true },
      { "letter": "C", "text": "合成トレーニング データのみを使用して構築されたモデル", "isCorrect": false },
      { "letter": "D", "text": "ルールベースのワークフロー専用に設計された小規模モデル", "isCorrect": false }
    ],
    "explanation": "ファインチューニングとは、事前学習済みのベースモデルを取得し、ドメインやタスクに特化したデータでさらに学習を続けることで、特定の業務シナリオの用語・文体・パターンをより正確に反映させる手法です。モデルは汎用的な基盤から出発しますが、重みを調整することで狭い範囲のタスクに対する性能を高めます。事前学習済み基盤モデルをそのまま使う選択肢、合成データのみで定義される選択肢、データから学習しないルールベースの仕組みは、いずれもファインチューニングの定義には当たりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 214,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "大企業が、多くの部門で要約やコンテンツ作成のために生成AIの活用を検討していますが、まだ自社ドメイン向けのクリーンでラベル付けされたデータセットを持っていません。\nこの場合、すぐにモデルをファインチューニングするよりも、まず事前学習済みモデルとプロンプト エンジニアリング、グラウンディングから始める方が通常は適切です。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "高品質でドメイン固有のトレーニング データがまだ整っていない場合、事前学習済みの基盤モデルから始め、プロンプトと検索拡張生成(社内データへのグラウンディング)で挙動を調整する方が、通常はより効果的です。この方法は迅速で低リスクであり、ファインチューニングに投資する前に本当に価値がある領域を見極める助けになります。誤り(B)とすると、ファインチューニングを先に行うべきだという意味になりますが、良質なデータがない状態でファインチューニングを行うとノイズやバイアスが増幅され、コストが増加し、柔軟性も損なわれるため、クリーンでラベル付けされたデータセットがまだないという前提と矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 215,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Fabrikam は小規模な Copilot パイロットから全社展開へ移行しようとしています。AI変革リーダーは、単発の立ち上げイベントではなく、実際に定着する AI チャンピオン プログラムを望んでいます。\n持続可能な AI チャンピオン プログラムの設計として最も適したアプローチはどれですか?",
    "options": [
      { "letter": "A", "text": "一度だけボランティアを募集し、その後は一切フォローアップしない", "isCorrect": false },
      { "letter": "B", "text": "プログラムを「技術的」なものに留めるため、IT部門のスタッフのみを選ぶ", "isCorrect": false },
      { "letter": "C", "text": "全員に順番が回るよう、チャンピオンを毎週交代させる", "isCorrect": false },
      { "letter": "D", "text": "明確な役割を定義し、部門を横断したチャンピオンを選び、研修を提供し、定期的にコミュニティとして集まる", "isCorrect": true }
    ],
    "explanation": "正解は D です。持続的なチャンピオン プログラムには、明確な役割の定義、事業部門や地域を横断したチャンピオンの選出、継続的なコミュニケーションや学習の機会、リソースへのアクセスといった構造とサポートが必要です。これにより、チャンピオンが長期にわたって関与し続け、効果を発揮できます。ボランティアを放置する案はコミュニティとして機能せず、ITスタッフに限定する案は現場の信頼や影響力を欠き、毎週交代させる案は専門性や信頼関係を築く時間を奪ってしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 216,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikam の戦略チームは、CEO向けの「事業の現状」資料を準備しています。\nシナリオ\n次のことが必要です。\n外部の市場・競合動向と、社内の戦略資料や顧客メモを統合し、スライドやメールで再利用できるナラティブにまとめる\n資料の中の数ページについては、地域別の売上と利益率のデータセットを深く分析し、グラフやドリルダウンを使って「前四半期からの変化」を説明する\n彼らは既に Microsoft 365 Copilot のライセンスを持ち、その Researcher と Analyst エージェントを活用したいと考えています。\n質問\nResearcher と Analyst の本来の使い方に最も合致するアプローチはどれですか?",
    "options": [
      { "letter": "A", "text": "まず Researcher を使ってナラティブ レポートを作成し、その後 Analyst を使って売上データセットのグラフや詳細な分析を行う", "isCorrect": true },
      { "letter": "B", "text": "チームが1つのエージェントだけ学べば済むように、すべて Analyst を使い、複雑さを避けるため Researcher は使わない", "isCorrect": false },
      { "letter": "C", "text": "Analyst を使って長文の市場ナラティブを作成し、その後 Researcher に切り替えて売上ファイルからグラフを生成する", "isCorrect": false },
      { "letter": "D", "text": "Researcher と Analyst は主に開発者向けであるため、両方を使わず標準の Copilot Chat だけに頼る", "isCorrect": false }
    ],
    "explanation": "正解は A です。Researcher は、Webと社内の作業グラフの情報を組み合わせ、引用付きの構造化されたレポートを作成する、複雑で多段階のリサーチ タスクに適しています。これは市場動向や社内資料、顧客メモを統合して経営層向けナラティブを作る要件に合致します。一方 Analyst は添付データセット(Excelファイルなど)を直接操作し、グラフを作成し、仮説を検証し、数値の変動要因を説明する、データアナリストのように振る舞うエージェントです。したがって、まずナラティブに Researcher を使い、データセットの深掘りに Analyst を使う組み合わせが両者の強みに最も合致します。Analyst だけに頼る案は横断的なリサーチに向かず、役割を逆転させる案は混乱を招き、標準 Copilot Chat のみに頼る案は深いリサーチやデータ分析のニーズを満たせません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 217,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるチームが、顧客からのメール、チャットの記録、通話メモを要約する生成AIソリューション向けにデータを準備しています。これらの情報の多くは自由形式のテキストや音声データであり、使用する前に文字起こし、クリーニング、機密情報の除去が必要です。\nこれらのデータソースは ________ データの例です。",
    "options": [
      { "letter": "A", "text": "非構造化", "isCorrect": true },
      { "letter": "B", "text": "構造化", "isCorrect": false },
      { "letter": "C", "text": "合成", "isCorrect": false },
      { "letter": "D", "text": "表形式", "isCorrect": false }
    ],
    "explanation": "メール、チャットログ、通話記録は、データベースの行・列のような固定スキーマに従わない、典型的な非構造化データです。AIの学習やグラウンディングに利用する前に、文字起こし、正規化、個人情報の除去といった前処理が必要になることが多いです。構造化データはリレーショナルテーブルのようなスキーマに基づく形式を指し、合成データは人工的に生成されたデータ、表形式データは構造化データの一種であり、いずれも自由形式のテキストであるこれらのソースには当てはまりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 218,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AI プログラム マネージャーは次のように述べています。\n「AI チャンピオン プログラムは、適切な利用方法を実践し、質問に答え、各チームでの成功・失敗に関するフィードバックを持ち帰る現場のアドボケイトを生み出すことで、導入の拡大を助ける。」\nこれは AI チャンピオンが重要である理由を正しく説明していますか?",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "正解は A です。AI チャンピオンは、現場のアドボケイトやチェンジ エージェントとして、導入の拡大に重要な役割を果たします。実践的な活用例を示し、同僚のスキル習得を支援し、摩擦やリスク、満たされていないニーズに関するフィードバックを伝えることで、中央のプログラムがトレーニングやガイダンス、製品設定を調整できるようにします。誤り(B)とすると、チャンピオンが導入に実質的な影響を与えないことになりますが、これはエンゲージメントの向上、変化への抵抗の低減、AIツールと実際の業務との適合性向上におけるチャンピオンの実証済みの価値を無視しています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 219,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "大規模で汎用的なデータセットで学習され、多くのタスクで再利用でき、パラメータを変更せずにプロンプトだけで適応させることが多いモデルは、________ モデルと呼ぶのが最も適切です。",
    "options": [
      { "letter": "A", "text": "事前学習済み基盤", "isCorrect": true },
      { "letter": "B", "text": "ファインチューニング済み", "isCorrect": false },
      { "letter": "C", "text": "ゼロからのカスタム", "isCorrect": false },
      { "letter": "D", "text": "ルールベース", "isCorrect": false }
    ],
    "explanation": "事前学習済み基盤モデルは、大規模で多様なデータセットで一度学習され、さまざまなシナリオで再利用されます。組織はプロンプトの設計、自社データによるグラウンディングの追加、場合によってはファインチューニングによってこれを適応させますが、出発点は同じ汎用的な事前学習済みモデルです。ファインチューニング済みモデルはこの基盤モデルをさらにドメイン固有データで適応させたもの、ゼロからのカスタムモデルは既存の基盤モデルを活用しない学習、ルールベースのシステムはデータから学習しない仕組みであり、いずれも該当しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 220,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contoso は、問題の種類と望ましい応答スタイルでラベル付けされた、大規模で高品質なサポート会話のデータセットを持っています。彼らはチャットボットに次のことを求めています。\nすべてのエージェントで一貫したトーンと言い回しを使用する\n狭く明確に定義されたドメインを大量に処理する\n実行時のプロンプトの複雑さとレイテンシを最小化する\nこれらの要件に最も適したアプローチはどれですか?",
    "options": [
      { "letter": "A", "text": "汎用プロンプトのまま事前学習済みモデルのみを使用する", "isCorrect": false },
      { "letter": "B", "text": "Contoso のラベル付けされたサポート会話を使ってベースモデルをファインチューニングする", "isCorrect": true },
      { "letter": "C", "text": "モデルを純粋なルール エンジンに置き換える", "isCorrect": false },
      { "letter": "D", "text": "追加の学習を行わず検索拡張生成(RAG)のみを使用する", "isCorrect": false }
    ],
    "explanation": "Contoso のラベル付けされたサポート会話を使ってベースモデルをファインチューニングすることで、モデルは会社が望むトーン、構成、ドメイン固有のパターンを内部化できます。これは、一貫した挙動と実行時のプロンプトの簡素化が重要となる、大量かつ狭いドメインのシナリオにおいて特に有効です。実行時に必要なプロンプトが単純になるため、レイテンシも改善できます。汎用プロンプトのままの事前学習済みモデルは規模が大きくなるとトーンやドメイン挙動を安定して再現できず、ルール エンジンは自然な会話のニュアンスを捉えられず、RAGのみでは事実に基づくグラウンディングは改善できてもトーンや文体はプロンプトに依存したままで、ファインチューニングのようにパターンをモデルに永続的に組み込むことはできません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 221,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contoso は Azure OpenAI を使って社内ナレッジ アシスタントを構築しています。関係者からは、モデルの回答が冗長で一貫性がなく、重要な決定事項を把握しづらいという声が上がっています。チームは、常に「背景」「決定事項」「次のステップ」という3つのセクションを含む、短く構造化された回答を望んでいます。\nチームが最初に適用すべきプロンプト エンジニアリングの手法はどれですか?",
    "options": [
      { "letter": "A", "text": "プロンプト テンプレートに明示的な書式指示とセクション見出しを追加する", "isCorrect": true },
      { "letter": "B", "text": "プロンプトを変更せずに、事前学習済みモデルからファインチューニング済みモデルに切り替える", "isCorrect": false },
      { "letter": "C", "text": "既存のプロンプトのまま、温度(temperature)パラメータだけを下げる", "isCorrect": false },
      { "letter": "D", "text": "各回答のあとにユーザーが手動で出力を短縮するよう依頼する", "isCorrect": false }
    ],
    "explanation": "ここで最も直接的なプロンプト エンジニアリングの手法は、特定の構造(セクション名や簡潔さの制約を含む)で応答するようモデルに明示的に指示することです。システムまたはユーザー プロンプトを「背景・決定事項・次のステップの3セクションで回答してください」と更新することで、基盤モデルを変更せずに一貫した予測可能な出力を実現できます。モデルを変更する前にプロンプトを改善しないファインチューニングは望ましくない挙動を固定しコストや複雑さを増やすリスクがあり、温度を下げるだけでは3セクションの構造は保証されず、ユーザーに手動で短縮させる方法は企業規模のソリューションとして拡張性がありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 222,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam は、生成AIを使って顧客からのメールを要約し、Outlook内で返信の草案を提案する取り組みを試したいと考えています。現段階ではカスタム アプリやAPIの構築を避け、迅速なユーザー導入に集中したいとしています。\nこの段階では、すぐに Azure OpenAI によるカスタム ソリューションへ投資するのではなく、Microsoft Copilot for Microsoft 365 から始めるのが最も適切なアプローチです。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "主に Outlook、Teams、Word を利用するビジネス ユーザーにとって、Copilot for Microsoft 365 は、構築やホスティングを行わずに生成AIを導入できる最も迅速な方法です。要約や文章作成の機能を標準で提供するため、カスタム Azure OpenAI ソリューションが本当に必要かを判断する前に、価値と導入状況を検証できます。誤り(B)とすると、カスタム Azure OpenAI ソリューションを先に行うべきだという意味になりますが、これはAPI、オーケストレーション、統合といった追加の複雑さを持ち込み、この段階でカスタム開発を避けたいという要件と矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 223,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある AI変革リーダーは、Azure OpenAI ベースのアシスタントが理由を説明せずに結論へ飛びつくことが多いと気づきました。リスクおよびコンプライアンス上の理由から、人間がロジックを確認できるよう、モデルに中間的な推論ステップを示させる必要があります。\nこの要件に最も適したプロンプト エンジニアリングの変更はどれですか?",
    "options": [
      { "letter": "A", "text": "「最終的な回答の前に、段階的に考え、推論過程を示してください」といった指示を追加する", "isCorrect": true },
      { "letter": "B", "text": "許可する最大トークン数を増やすだけにする", "isCorrect": false },
      { "letter": "C", "text": "すべてのシステム指示を削除し、モデルの既定の挙動に任せる", "isCorrect": false },
      { "letter": "D", "text": "ユーザーがより詳しい説明を求めるときに、手動で追加の質問をするよう依頼する", "isCorrect": false }
    ],
    "explanation": "透明な推論を促すには、プロンプトでモデルに「段階的に考える」「推論過程を示す」「最終的な推奨の前に根拠を説明する」よう明示的に指示する必要があります。これは思考の連鎖(chain-of-thought)型のプロンプト エンジニアリング手法であり、検証可能なロジックを求めるビジネス要件に合致します。最大トークン数を増やすだけでは構造化された推論ステップは保証されず、システム指示を削除すると制御が失われ挙動がより予測不能になり、ユーザーに毎回詳細を求めさせる方法は一貫性がなく、堅牢なプロンプト エンジニアリングの解決策とは言えません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 224,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Traders は、生成AIをカスタムの業務用Webアプリケーションに組み込みたいと考えています。開発者には、大規模言語モデルへのAPIレベルのアクセス、プロンプトの制御、検索機構を使って自社データに応答をグラウンディングする機能が必要です。\nこのニーズを満たすため、チームは中核となる生成AIサービスとして ________ を使用すべきです。",
    "options": [
      { "letter": "A", "text": "Microsoft Copilot for Sales", "isCorrect": false },
      { "letter": "B", "text": "Power Automate のプロセス マイニング", "isCorrect": false },
      { "letter": "C", "text": "Azure OpenAI Service", "isCorrect": true },
      { "letter": "D", "text": "Microsoft Copilot for Microsoft 365", "isCorrect": false }
    ],
    "explanation": "Azure OpenAI Service は、強力な生成モデルをAPIとして提供するため、カスタム アプリケーションやオーケストレーション フローを構築する開発者に最適です。プロンプトの設計、企業データによるグラウンディング、他のAzureサービスとの統合が可能で、APIレベルの制御とカスタム アプリへの統合という要件に合致します。Copilot for Sales はCRMワークフローに特化したSaaS型Copilot、Power Automate のプロセス マイニングはプロセスの分析・最適化に特化したもの、Copilot for Microsoft 365 はOfficeワークロード向けに最適化されており、いずれもカスタムWebアプリケーションへの組み込みには適していません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 225,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある AI変革リーダーは、Microsoft 365 Copilot の戦略を次のように説明しています。\n「多くの組織では、まず Microsoft 365 Copilot のコア機能を有効化すること(『購入』)から始めるべきだ。Copilot が業務プロセスを完全にカバーできない部分が分かったら、エージェント、コネクタ、プラグインで拡張すべきだ。それでも要件が満たされない場合や、Microsoft 365 の範囲外の機能が必要な場合にのみ、独立したカスタムAIソリューションを構築すべきだ。」\nこの記述は、Copilot における構築・購入・拡張の判断基準を適切に表していますか?",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "正解は A です。これは典型的なガイダンスを反映しています。第一に、Microsoft 365 Copilot を、標準機能だけで価値を得られる製品として採用します。第二に、Copilot の拡張性フレームワーク(エージェント、コネクタ、API、プラグイン)を使って特定のギャップに対応し、業務データやアクションと統合します。第三に、それらの拡張性オプションで不十分な場合や、シナリオの大部分が Microsoft 365 の範囲外にある場合にのみ、独自のソリューションを構築します。誤り(B)とすると、カスタムAIソリューションの構築を先に行うべき、あるいは拡張という独立した中間ステップが存在しないことを意味し、Copilot の拡張性に関する推奨計画ガイダンスと矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 226,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Traders は、社内の採用選考を支援するAIスクリーニング ツールを導入しています。内部監査の結果、同程度の資格や実績を持つ候補者の中で、ある過小評価されているグループの候補者が他より推薦されにくいことが判明しました。\n公正性、包摂性、アカウンタビリティに関する責任あるAIの基準を満たすため、最も適切な対応は ________ です。",
    "options": [
      { "letter": "A", "text": "全体的な精度の向上だけに注力し、グループ間の差異は無視する", "isCorrect": false },
      { "letter": "B", "text": "平均的な採用スピードが向上する限り、この差異を受け入れる", "isCorrect": false },
      { "letter": "C", "text": "潜在的なバイアスを調査し、データと特徴量を改善し、モデルを調整し、必要に応じて採用プロセスを更新する", "isCorrect": true },
      { "letter": "D", "text": "すべての職種でAIシステムを永久に停止し、手動選考のみに依存する", "isCorrect": false }
    ],
    "explanation": "正解は C です。バイアスのある結果を検出した場合、責任あるAIの観点からは否定や放棄ではなく、調査と改善が求められます。これには、データの代表性の確認、問題のある特徴量のチェック、モデルやしきい値の調整、採用プロセスやガイダンスの更新が含まれます。また、意思決定を記録し、変更内容を関係者に伝えることで透明性とアカウンタビリティを保ちます。全体の精度だけを高めても特定グループへの重大な悪影響は残る可能性があり、公正性の確認にはグループレベルの影響を考慮する必要があります。スピードを公正性や包摂性より優先することは責任あるAIの原則と矛盾し、法的・倫理的リスクを生みます。AIを完全に停止しても、既存プロセスのバイアスには対処できず、より公平な解決策への道も開けません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 227,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam の変革リーダーは次のように主張しています。\n「非常に大量のデータを収集していれば、それがノイズの多いデータやラベル付けが不十分なデータであっても問題ない。最新の生成AIモデルは学習中に低品質なデータを自動的に補正してくれる。」\nこの記述は正しいですか?",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "この記述は誤りです。大規模モデルは驚くほど頑健な場合がありますが、品質の低いデータは依然として品質の低いモデルにつながります。モデルの高度さがいくら進んでも、系統的にノイズが多く、誤ってラベル付けされ、不完全なデータを完全に補うことはできません。良いAIの成果は、モデルの性能と学習データの品質・関連性の両方に依存します。正しい(A)とすると、量だけで十分だという意味になりますが、これは誤りです。低品質データの大量収集は、バイアスやエラー、不安定性をモデルに組み込み、信頼性と信頼を損なう可能性があります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 228,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Traders の変革リーダーは次のように主張しています。\n「Outlook の Copilot はプロンプトから新しいメールを作成できるだけでなく、長いメール スレッドを要約して、ユーザーがすべてのメッセージを読まなくても要点やアクション項目をすぐに把握できるようにすることもできる。」\nこの記述は正しいですか?",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "正解は A です。Outlook の Copilot は、メッセージの作成と理解の両方のシナリオをサポートします。ユーザーのプロンプトとスレッドの文脈に基づいてメール メッセージを作成できるほか、長いメールの会話を要約して、何が話し合われ、どのようなフォローアップが必要かをユーザーが素早く把握できるようにします。誤り(B)とすると、Outlook の Copilot がこれらの機能のうち一方しか、あるいはどちらも実行できないことになりますが、これは不正確です。新しいメッセージの作成とスレッドの要約は、いずれも Copilot in Outlook の中核機能です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 229,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contoso のデジタル サービス チームは、AIへの投資先を検討しています。いくつかのアイデアを挙げ、標準的なレポーティングや単純な自動化ではなく、明らかに機械学習を必要とするものはどれかを検討しています。\n機械学習の最も有力な候補となるシナリオはどれですか?",
    "options": [
      { "letter": "A", "text": "既存のBIレポートを使った、製品ラインごとの月次収益ダッシュボード", "isCorrect": false },
      { "letter": "B", "text": "今後30日以内にサブスクリプションを解約しそうな顧客の予測", "isCorrect": true },
      { "letter": "C", "text": "よくあるITの質問と回答を一覧化した静的な社内イントラネットFAQページ", "isCorrect": false },
      { "letter": "D", "text": "注文合計額が一定のしきい値未満の場合に手数料を免除する単一のルール", "isCorrect": false }
    ],
    "explanation": "機械学習は、少数の単純なルールでは対応しきれないほど複雑な、履歴データからの結果の予測やパターンの発見に最も価値を発揮します。解約しそうな顧客を予測することは、過去の行動や結果を使って将来の解約リスクを推定する、典型的な機械学習のシナリオです。収益ダッシュボードは既に起きたことを要約する記述的分析であり、BIツールで対応できます。静的なFAQページはコンテンツの公開であり、パターン検出や予測を必要としません。固定しきい値に基づく手数料免除ルールは単純な業務ロジックであり、モデルよりもルールとして実装する方が簡単で安価かつ透明性が高いです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 230,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam の不正対策チームは、決済不正への対策を強化したいと考えています。いくつかの選択肢を挙げています。\n機械学習ソリューションに最も適したシナリオはどれですか?",
    "options": [
      { "letter": "A", "text": "一定額を超えるすべての取引を不審として自動的にフラグ付けする", "isCorrect": false },
      { "letter": "B", "text": "既存のBIツールを使って、地域・チャネル・製品ライン別の月次および四半期の収益レポートを作成する", "isCorrect": false },
      { "letter": "C", "text": "スキャンした請求書を光学文字認識(OCR)のみでテキストに変換する", "isCorrect": false },
      { "letter": "D", "text": "各顧客のデバイス、位置情報、取引履歴にわたる過去の行動を使って、通常とは異なる決済パターンを検知する", "isCorrect": true }
    ],
    "explanation": "金額、デバイス、位置、時間、顧客履歴など多くの信号にわたって通常とは異なる決済パターンを検知することは複雑で、時間とともに変化します。機械学習モデルは顧客やセグメントごとの「通常」を学習し、異常な活動をフラグ付けできるため、静的なルールに比べて特に大きな価値を発揮します。単一のしきい値ルールは実装や説明が容易ですが、微妙な不正パターンの多くを見逃します。収益レポートはBIやレポーティング ツールで対応できる標準的な記述的分析であり、予測やパターン学習を必要としません。OCRは画像をテキストに変換するものであり、それ自体はこのサブトピックが対象とする予測・パターン学習型のシナリオではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 231,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikam は、日常業務で Microsoft 365 Copilot をすでに効果的に利用しています。今後は Copilot に次のことを求めています。\nサードパーティのCRMおよびチケット管理システムのデータを使って質問に回答する\nCopilot のチャットから多段階のワークフロー(チケットの作成・更新)をトリガーする\n体験を別のカスタム アプリではなく、Microsoft 365 Copilot と Teams の中に留める\nMicrosoft 365 Copilot の拡張性フレームワークに最も合致するアプローチはどれですか?",
    "options": [
      { "letter": "A", "text": "Microsoft 365 Copilot を、別のWebサイトでホストされるカスタム Azure OpenAI チャットボットに置き換える", "isCorrect": false },
      { "letter": "B", "text": "ベースの Copilot 体験のプロンプト改善のみを行い、統合作業は一切行わない", "isCorrect": false },
      { "letter": "C", "text": "新しい Power BI ワークスペースを作成し、そこでCRMダッシュボードを共有する", "isCorrect": false },
      { "letter": "D", "text": "Copilot コネクタとエージェント(Copilot Studio などのツールを経由)を使って Microsoft 365 Copilot を拡張し、外部データとアクションを取り込む", "isCorrect": true }
    ],
    "explanation": "正解は D です。このシナリオでは「置き換え」ではなく「拡張」が求められています。Fabrikam は Copilot を Microsoft 365 の体験の中に留めつつ、外部データやワークフローへのアクセスを追加したいと考えています。Microsoft 365 Copilot の拡張性フレームワーク(データ用のコネクタ、ワークフロー用のエージェントやツール)を使うことで、コアのCopilot体験を捨てずにCRM/チケット管理の知識やアクションを取り込めます。既存のCopilot体験を捨てて別のアプリへ移行する案はアプリ内の価値やガバナンスを失い、プロンプトの微調整のみでは新しいデータ接続やワークフローを作成できず、Power BI ワークスペースはデータの可視化には役立ってもCopilotの対話型体験でそれを表面化したりアクションを実行させたりすることはできません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 232,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Traders は、現場で作業する技術者向けに「フィールド サービス Copilot」を作成したいと考えています。\n要件\nR1: 技術者が機器のプレート、ラベル、手書きのメモを撮影できるようにし、それらの画像からテキストを確実に抽出できる必要がある\nR2: アシスタントは、セマンティック検索およびベクター検索を使用して、既存のメンテナンス マニュアル、作業指示書、過去のチケットに関する質問に回答できる必要がある\nR3: AIチームには、モデルの設定、ツールの接続、アシスタントの構成、デプロイ・監視・ガバナンスの管理を行うための、Azure上の中心的な環境が必要である\n提案されたソリューション\nアップロードされた写真に対して OCR と画像解析を行うために Azure AI Vision を使用する\nマニュアル、作業指示書、チケットをインデックス化し、アシスタントにセマンティック/ベクター検索を提供するために Azure AI Search を使用する\nモデルの設定、Vision と Search の接続、アシスタントのデプロイ・ガバナンスの管理を行う主要なワークスペースとして Azure AI Foundry を使用する\nこの提案されたソリューションは要件を満たしていますか?",
    "options": [
      { "letter": "A", "text": "はい", "isCorrect": true },
      { "letter": "B", "text": "いいえ", "isCorrect": false }
    ],
    "explanation": "正解は A です。Azure AI Vision は OCR と画像解析を提供することで R1 に直接対応し、機器のプレート、ラベル、メモからテキストを抽出できます。Azure AI Search はマニュアルや過去のチケットをインデックス化し、セマンティック/ベクター検索を可能にすることで R2 を満たし、アシスタントが関連する文脈を取得できるようにします。Azure AI Foundry は、チームがアシスタントを設定し、Vision と Search をツールとして接続し、デプロイとガバナンスをエンドツーエンドで管理できる中心的な環境として機能することで R3 をサポートします。「いいえ」を選ぶと少なくとも1つの要件が満たされていないことになりますが、各要件は Azure AI Vision、Azure AI Search、Azure AI Foundry のいずれかの文書化された機能に明確に対応しており、提案された設計に明らかなギャップはありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 233,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある企業は、社内のデータソースに接続し、自然言語でタスクを自動化し、Webや Microsoft Teams などのチャネルに展開できる、カスタムAIエージェントを構築・管理したいと考えています。グラフィカルでローコードの環境を好んでいます。\nこのシナリオに最も適した Copilot 製品は ________ です。",
    "options": [
      { "letter": "A", "text": "GitHub Copilot", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Security Copilot", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365 Copilot", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilot Studio", "isCorrect": true }
    ],
    "explanation": "正解は D です。Microsoft Copilot Studio は、業務データに接続し、複数のチャネルに公開できるAIエージェントを構築・カスタマイズ・管理するための、ローコードのグラフィカルなプラットフォームです。大がかりなカスタム コードを書かずにエージェントを編成したい業務ソリューション チーム向けに設計されています。GitHub Copilot は開発者ツールでのコードの記述・理解に特化しており、Microsoft Security Copilot はセキュリティ運用や脅威分析に特化しており、Microsoft 365 Copilot はOfficeアプリに組み込まれた生産性アシスタントでエージェントやプラグインを利用する側であり、いずれもビジュアルにエージェントを構築するための主要なツールではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 234,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Traders は、150名の早期採用者による Microsoft 365 Copilot のパイロットを成功させました。今後は数千人の従業員にAIを展開し、次のことを確保したいと考えています。\nAIに関する一貫したメッセージング\n役割に応じたローカルな研修と事例\n事業部門からの継続的なフィードバック ループ\nそこで、変革・導入計画の一環として、AI ________ プログラムを正式に制度化することにしました。",
    "options": [
      { "letter": "A", "text": "ペネトレーション テスト", "isCorrect": false },
      { "letter": "B", "text": "ポリシーのみ", "isCorrect": false },
      { "letter": "C", "text": "チャンピオン", "isCorrect": true },
      { "letter": "D", "text": "ライセンス", "isCorrect": false }
    ],
    "explanation": "正解は C です。パイロットから全社展開へ移行する際、AI チャンピオン プログラムはチェンジ マネジメントの重要な要素になります。一貫したメッセージの発信、現場でのベスト プラクティスの共有、同僚へのサポート、そして中央のAIチームへのフィードバックの経路を提供します。ペネトレーション テストはセキュリティ検証に関するものであり、導入やチェンジ マネジメントとは無関係です。ポリシーのみでは草の根の推進力や支援の必要性を無視してしまい、ポリシーだけで利用が進むことはほとんどありません。ライセンスはアクセス権の付与に関わるものであり、コミュニケーションやコーチング、コミュニティ構築には対応できません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 235,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Works は、Defender XDR、Sentinel、Intune を含む成熟したMicrosoftセキュリティ スタックを持っています。セキュリティ オペレーション センターは、インシデントを要約し、複数ツールにわたる信号を関連付け、自然言語でセキュリティ コンテキスト内の対応アクションを提案できる Copilot 体験を求めています。\nこの要件に最も適した Copilot 製品はどれですか?",
    "options": [
      { "letter": "A", "text": "GitHub Copilot", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365 Copilot", "isCorrect": false },
      { "letter": "C", "text": "Microsoft Security Copilot", "isCorrect": true },
      { "letter": "D", "text": "Microsoft Copilot Studio", "isCorrect": false }
    ],
    "explanation": "正解は C です。Microsoft Security Copilot はセキュリティ チーム向けに構築されており、Microsoftのセキュリティ製品と統合して、防御者がインシデントを調査し、脅威をハンティングし、生成AIを使ってセキュリティの成果を向上させる支援をします。セキュリティ テレメトリ、アラート、対応ワークフローに最適化されています。GitHub Copilot は開発者の生産性とコード生成に特化しており、Defender や Sentinel を横断したセキュリティ インシデント調査は対象外です。Microsoft 365 Copilot は Word、Excel、Outlook、Teams での生産性シナリオを対象とし、セキュリティ特有の調査機能は提供しません。Microsoft Copilot Studio はセキュリティ関連を含むエージェントの構築を支援できますが、標準では Security Copilot が提供する専用のセキュリティ統合、テレメトリの理解、ワークフローは備えていません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 236,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam は、プロンプトに明確な指示や例を追加した後でも、生成AIアシスタントに時折ハルシネーションが発生することに気づいています。あるソリューション アーキテクトは、プロンプト エンジニアリングはハルシネーションを減らすことができるが、データ ガバナンス、評価、安全管理を完全に置き換えることはできないと説明しています。\nこの記述は正しいですか?",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "プロンプト エンジニアリングは、指示を明確にし、出力を制約し、例を提供することで挙動を大幅に改善できますが、高品質なデータ、評価、安全管理の完全な代替にはなりません。企業は、ハルシネーション、バイアス、安全性リスクを管理するために、コンテンツ フィルター、モニタリング、ガバナンスを依然として必要とします。誤り(B)とすると、プロンプト エンジニアリングだけでハルシネーションや安全性の問題を解決できることになりますが、これは誤解を招きます。責任あるAIには、プロンプト自体を超えた、評価やコンテンツ フィルタリング、ガバナンスを含む広範な管理が依然として必要です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 237,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso の法務チームは、文書内で直接、下書きの作成、既存ファイルからのコンテンツの追加、異なるトーンでの文章の書き換えを支援してほしいと考えています。Wordの中で作業を続け、他のツールへのコピー&ペーストを避けたいとしています。\nこれらの機能に最も合致する Copilot 体験はどれですか?",
    "options": [
      { "letter": "A", "text": "Copilot in Word", "isCorrect": true },
      { "letter": "B", "text": "Copilot in Excel", "isCorrect": false },
      { "letter": "C", "text": "Copilot in Outlook", "isCorrect": false },
      { "letter": "D", "text": "Copilot in Microsoft Teams", "isCorrect": false }
    ],
    "explanation": "正解は A です。Copilot in Word は長文の文書作成向けに設計されており、プロンプトから新しいコンテンツを作成したり、既存ファイルから文書を構築したり、望むトーンや文体に合わせて文章の一部を書き換えたりすることが、すべて Word のキャンバス内で可能です。Copilot in Excel は数値データの分析や数式の生成・説明、表や範囲の操作に重点があり、完全な文書作成を対象としていません。Copilot in Outlook はメール メッセージやスレッドの作成・要約が中心であり、複雑な複数ページの文書は対象としていません。Copilot in Microsoft Teams は主に会議やチャットの要約、アクション項目の提案、チャット スレッドのキャッチアップを支援するためのものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 238,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikam の財務チームは、Excelに地域・四半期別の大規模な収益データセットを持っています。彼らは次のことを求めています。\n「どの地域が四半期ごとに最も成長したか」といった自然言語での質問\n数式や計算列の自動生成\n複雑な数式を手動で書かずにトレンドに関する洞察を得る\nCopilot in Excel が実現できることに最も合致する説明はどれですか?",
    "options": [
      { "letter": "A", "text": "テンプレートからグラフを描くだけで、数式は依然として手動で書く必要がある", "isCorrect": false },
      { "letter": "B", "text": "すべての組み込みExcel関数を単一のAI関数に置き換える", "isCorrect": false },
      { "letter": "C", "text": "自然言語のプロンプトから、データの分析、数式の生成・説明、計算列の作成を支援する", "isCorrect": true },
      { "letter": "D", "text": "データの取り込みのみ可能で、分析は支援しない", "isCorrect": false }
    ],
    "explanation": "正解は C です。Copilot in Excel は、自然言語を使ったデータの調査・分析を支援します。数式の作成と説明を助け、既存データに基づいて計算列や行を提案し、トレンドや洞察を浮き立たせることができ、これは財務チームのニーズに直接合致します。グラフ作成のみに限定する説明はCopilotの能力を過小評価しており、数式や洞察の提供といった機能を含んでいません。既存のExcel関数を置き換えるという説明は不正確で、Copilotは既存の関数と並行して機能します。データ取り込みのみという説明は実態と正反対で、Copilotはまさに分析と解釈を支援するために構築されています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 239,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Works は、複数の地域や層にわたる顧客からの製品に関する質問を支援する生成AIアシスタントを構築しています。評価の過程で、ある国の顧客に対してはモデルが良好に機能するものの、学習データが少なかった過小評価地域の顧客に対しては回答の質が低いことが判明しました。\n最も適切な次のステップは何ですか?",
    "options": [
      { "letter": "A", "text": "最大の市場でモデルがうまく機能しているため、性能差を受け入れる", "isCorrect": false },
      { "letter": "B", "text": "プロンプトを調整して、モデルに「すべての顧客に公平に対応する」よう求めるだけにする", "isCorrect": false },
      { "letter": "C", "text": "モデルがより多様な回答パターンを探索できるように温度(temperature)を上げる", "isCorrect": false },
      { "letter": "D", "text": "過小評価地域からより代表性の高いデータを追加して学習・評価データセットを充実させる", "isCorrect": true }
    ],
    "explanation": "問題は、データセットがモデルが対応するすべての顧客を代表していないことです。正しい対応は、過小評価地域のデータを追加・精査して代表性を改善し、その上でモデルを再評価することです。これにより、セグメント全体での公正性、信頼性、一貫した品質が支えられます。不均等な性能を受け入れることは公正性、信頼、潜在的なコンプライアンス義務を無視し、責任あるAIの原則と矛盾します。プロンプトの変更だけでは、基盤となるデータ分布の系統的なギャップを修正できません。温度を上げるだけでは応答のばらつきが増すだけで、データの欠落や過小評価への対応にはならず、信頼性を悪化させる可能性もあります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 240,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso の経営層は、メールの作成、会議の要約、Word、Excel、PowerPoint、Outlook、Teams での文書改善など、日常業務の生産性向上に生成AIを活用したいと考えています。\n外部の基幹業務システムとの統合は今のところ急を要しませんが、大規模なエンジニアリングプロジェクトを行わずに3〜6か月で明確な価値を示したいと考えています。\nまず取るべきアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "Azure OpenAI でカスタムAIアプリを構築し、Microsoft 365とは別に展開する", "isCorrect": false },
      { "letter": "B", "text": "まず Microsoft 365 Copilot をそのまま展開し、拡張性の計画は後のフェーズで行う", "isCorrect": true },
      { "letter": "C", "text": "Copilot機能を有効にする前に、すぐにカスタムエージェントとコネクタを構築する", "isCorrect": false },
      { "letter": "D", "text": "すべての業務システムをカスタムエージェントとしてモデル化するまでCopilotの導入を見送る", "isCorrect": false }
    ],
    "explanation": "主な目的が標準的なMicrosoft 365アプリ全体での生産性向上であり、深い統合が急を要しない場合、まずMicrosoft 365 Copilotをそのまま有効化して『買う』ことから始めるのが推奨されるアプローチです。これにより組織は早期に価値を実感しつつ、どこにギャップがあるか、どこでエージェントやコネクタなどの拡張性が後から価値を生むかを見極められます。カスタムアプリを別建てで構築したり、拡張を先行させたり、導入自体を遅らせたりすると、効果の実感が遅れ、不必要な複雑さを招きます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 241,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso Health は、業務・分析チーム向けに「Clinical Insights Copilot」を構築しています。\n要件\nR1: 臨床ガイドライン、社内ポリシー文書、Web上の最新の研究論文を統合し、引用を明記した構造化ブリーフィングを特定のトピックについて作成する\nR2: 添付されたCSVおよびExcelファイル(入院、再入院、在院日数)について、地域や期間ごとの傾向、外れ値、主要な要因を見つける\nR3: 臨床スタッフが手動でツールを設定するのではなく、タスクに応じて適切なエージェントを選択できるよう、ユーザー体験をシンプルに保つ\n提案されるソリューション\n臨床スタッフがトピックに関するブリーフィングを必要とし、Webと業務コンテンツを統合した共有可能なレポートを求める場合はResearcherエージェントを使用する\nアナリストが入院・再入院データセットをアップロードし、「前四半期と比べて何が変わったか」「外れ値はどこにあるか」といった質問をする場合はAnalystエージェントを使用する\n臨床スタッフが「物語的な調査にはResearcher、データセットの深い分析にはAnalyst」とわかるよう、簡単な利用ガイダンスを提供する\n質問\nこの要件とResearcher・Analystのマッピングは、これらのエージェントの意図された使い方と合致していますか。",
    "options": [
      { "letter": "A", "text": "はい", "isCorrect": true },
      { "letter": "B", "text": "いいえ", "isCorrect": false }
    ],
    "explanation": "R1はWebと社内コンテンツを横断する複数ソース調査であり、引用付きの構造化されたブリーフィングにまとめるという、典型的なResearcherの使用例です。R2は添付データファイルの操作、傾向や外れ値の特定、時系列での変化の説明という、まさにAnalystの領域です。R3についても、低レベルな設定を公開するのではなく、『どのタスクにどのエージェントを使うか』という簡単なガイダンスを提供することで対応できています。これはMicrosoftが位置付けるResearcher(深い調査とレポート作成)とAnalyst(データ中心の推論と分析)の使い方と完全に一致しており、各要件はそれぞれのエージェントの強みに明確に対応しています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 242,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Traders は、閲覧履歴、購入履歴、似た傾向を持つ顧客の行動に基づいて、ECサイト上で顧客ごとに異なる商品レコメンデーションを自動的に表示したいと考えています。新しい行動データが記録されるたびに、システムが継続的に改善されることも望んでいます。\nこのシナリオは________の典型的な利用例です。",
    "options": [
      { "letter": "A", "text": "静的なビジネスインテリジェンスレポート", "isCorrect": false },
      { "letter": "B", "text": "コールセンターのオペレーターによる手動レビュー", "isCorrect": false },
      { "letter": "C", "text": "機械学習ベースのパーソナライゼーション", "isCorrect": true },
      { "letter": "D", "text": "マーケティングが四半期ごとに更新するハードコードされた宣伝バナー", "isCorrect": false }
    ],
    "explanation": "これは典型的な機械学習ベースのパーソナライゼーションのシナリオです。レコメンデーションモデルは過去の行動データや顧客・商品間の類似性から学習し、各顧客が関心を持ちやすい商品を予測します。新しいデータが増えるほどモデルを再学習・更新でき、レコメンデーションの精度は時間とともに向上します。静的なBIレポートは過去の結果をまとめるだけで個々の行動にリアルタイムで適応せず、手動レビューは規模に対応できず体系的な学習もできません。固定的な宣伝バナーも行動データを使って個人に合わせることはできません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 243,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Traders は Microsoft 365 Copilot に以下を実現させたいと考えています。\nMicrosoft 365の外部でホストされている外部ナレッジベースのコンテンツをインデックス化し、それについて推論する\nそのコンテンツをCopilotの回答とMicrosoft Searchに反映させる\nCopilotにこのデータを『知って』もらうだけでよい場合、フルカスタムエージェントの構築は避ける\nこれを実現するために、主にMicrosoft 365 Copilotの________を使用すべきです。",
    "options": [
      { "letter": "A", "text": "API", "isCorrect": false },
      { "letter": "B", "text": "エージェント", "isCorrect": false },
      { "letter": "C", "text": "コネクタ", "isCorrect": true },
      { "letter": "D", "text": "Designer", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotコネクタは、外部の基幹業務データをMicrosoft Graphに取り込み、Copilot(およびMicrosoft Searchなどの他のMicrosoft 365のインテリジェント機能)がそのコンテンツについて推論できるようにする拡張オプションです。主な要件がCopilotの知識を強化することである場合、コネクタが拡張フレームワークの中で自然に当てはまる選択肢です。APIは主にCopilot機能へのプログラムによるアクセスやカスタムエンジンエージェントの構築に関するものであり、単体では外部コンテンツをMicrosoft 365にインデックスしません。エージェントは特定のワークフローとツールを持つ専用アシスタントが必要な場合に適していますが、ここでの核心的な要件はまずデータを取り込むことです。Designerは視覚コンテンツの生成に関するものであり、外部ナレッジベースのインデックス化や推論には対応しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 244,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso は、カスタマーサービス向けの生成AIアシスタントを試験運用しています。現在は1つのリージョンで小規模な概念実証として稼働しています。CIOは、モデルサーバーの手動管理やVMのスケールアウトをチームが行わずに、複数リージョンの数万人規模のユーザーに展開し、キャンペーン中の急激なトラフィック変動にも対応できるようにしたいと考えています。\nこの要件に最も適合するAzure AIサービスを使用する利点はどれですか。",
    "options": [
      { "letter": "A", "text": "各オフィスの固定オンプレミスGPUサーバーでモデルを実行する", "isCorrect": false },
      { "letter": "B", "text": "自動スケーリングなしで1台のVM上にコンテナ化されたモデルを1つホストする", "isCorrect": false },
      { "letter": "C", "text": "クラウドスケールの容量、自動スケーリング、マルチリージョンオプションを提供するマネージドAzure AIエンドポイントを使用する", "isCorrect": true },
      { "letter": "D", "text": "負荷の高い利用を避けるため、アプリを小規模な社内テストグループに限定する", "isCorrect": false }
    ],
    "explanation": "Azure AIサービス(Azure OpenAIおよび関連する生成AI機能を含む)は、変化する需要に自動的に対応できるマネージドなクラウドスケールのエンドポイントを提供し、複数のAzureリージョンへの展開も可能です。これにより、Contosoはモデルのホスティングや低レベルのインフラ管理を再設計することなく、小規模なパイロットからグローバルで高トラフィックな展開へ移行できます。オンプレミスの固定GPUハードウェアに固定するとグローバルなスケーリングが難しくAzureのマネージドサービスほどの柔軟性がありません。自動スケーリングのない単一VMはパイロットでは機能しても、急激で大きな負荷の下ではボトルネックになります。利用を限定する方法はスケーリングの課題を解決せず、企業規模で必要なビジネス価値を実現できません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 245,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "AIリードが経営陣に次のように説明しています。\n『開発者がVisual Studio Codeや他のIDEでコードを作成・リファクタリングするのを支援したい場合は、GitHub Copilotを選ぶべきです。オフィスワーカーが文書、メール、スプレッドシート、会議を支援してほしい場合は、Microsoft 365 Copilotを選ぶべきです。これらのCopilotはそれぞれ異なるペルソナとワークロードに最適化されています。』\nこの発言は正しいですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "GitHub Copilotは開発者を対象としており、コードエディタや開発環境でAIによるコード提案や説明を提供します。一方Microsoft 365 Copilotはナレッジワーカーに焦点を当て、Microsoft 365アプリに統合されて組織データを活用したコンテンツ作成、要約、分析、コラボレーションを支援します。これらは明確に異なる設計目標、統合方法、対象ペルソナを持っており、開発者向けと生産性向け製品の違いを否定することは、その区別を見落とすことになります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 246,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "グローバル銀行は、内部レポートの生成と要約にAzure OpenAIを使用したいと考えています。主な要件は次のとおりです。\n顧客データはデフォルトで基盤モデルの学習に使用されないこと\nデータが地域のデータ在住要件に従って処理・保存されること\nサービスへのアクセスがAzure RBACとプライベートネットワーキングで制御されること\nAzureのセキュリティベースラインおよび規制コンプライアンスへの準拠\nこれらの要件に最も適合するAzure AIサービスの利点はどれですか。",
    "options": [
      { "letter": "A", "text": "転送時の暗号化、データ在住オプション、RBAC、プライベートネットワーキング、規制ベースラインを含むエンタープライズグレードのセキュリティとコンプライアンス", "isCorrect": true },
      { "letter": "B", "text": "インターネット上から誰でもリクエストを送れる、認証なしの公開HTTPエンドポイント", "isCorrect": false },
      { "letter": "C", "text": "権限管理を簡単にするため、すべてのアプリで共有する単一の管理者アカウント", "isCorrect": false },
      { "letter": "D", "text": "グローバルなモデル品質向上のため、プロンプトと応答を他のテナントと自動的に共有する", "isCorrect": false }
    ],
    "explanation": "Azure AIサービスは、転送時の暗号化、Azure RBACとマネージドIDによる強力なID・アクセス管理、プライベートエンドポイントなどのプライベートネットワーキングのオプション、ポリシーに基づくコンプライアンスベースラインといったエンタープライズグレードのセキュリティとコンプライアンスを提供します。Azure OpenAIなどでは、データプライバシーの保証やデータ在住の選択肢も提供され、規制産業の要件に適合します。認証のない公開エンドポイントは機密な金融データには受け入れられず、単一の共有管理者アカウントは最小権限の原則に反し、他テナントとのデータ共有は顧客データを学習に使わない、あるいは他テナントに見せないという要件と直接矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 247,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "AIトランスフォーメーションリーダーが経営陣に次のように伝えています。\n『Azure OpenAIやエンタープライズCopilot体験を使用する場合、顧客のプロンプトと応答はデフォルトで基盤モデルの学習に使用されず、当社のデータはMicrosoftのエンタープライズデータプライバシーの取り組みのもとでテナント内に分離されたままです。』\nこの発言は正しいですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Microsoftのエンタープライズデータプライバシーに関する取り組みでは、Azure OpenAIやエンタープライズCopilotについて、顧客データ(プロンプト、応答、埋め込みなど)はデフォルトで基盤モデルの学習に使用されないとされています。データは顧客のテナントおよびリージョン設定に従って処理・保存され、テナント分離と規制コンプライアンスの要件を支えます。これを否定すると、Azure OpenAIやエンタープライズCopilotが常に顧客データで学習する、あるいはテナント間でデータを共有するという、Microsoftが文書化しているプライバシー保証と矛盾する主張になります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 248,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、異なる事業部門で3つの小規模な生成AIパイロットを運用しています。経営層は現在、次のことを望んでいます。\nこれらを数十の本番アプリに統合する\nシーズンピーク時のトラフィック10倍増に対応する\n容量追加や新リージョンが必要になるたびにアプリを書き直すことを避ける\n生成AIワークロードのために________を活用できるよう、Azure AIサービスに依存する計画です。",
    "options": [
      { "letter": "A", "text": "決して変わらない固定のアプライアンス型ハードウェア", "isCorrect": false },
      { "letter": "B", "text": "クォータに基づき、Azureリージョン全体でスケーリングできるクラウドスケールの弾力性", "isCorrect": true },
      { "letter": "C", "text": "共有できないシングルユーザーのデスクトップ展開", "isCorrect": false },
      { "letter": "D", "text": "オンプレミスクラスターのみでの手動モデルシャーディング", "isCorrect": false }
    ],
    "explanation": "Azure AIサービスとAzure OpenAIは、クォータの調整、追加リージョンへの展開、Azureの基盤となる自動スケーリングとトラフィック管理の活用により、クラウドスケールの弾力性を提供します。これにより、Tailwind Tradersは需要が増えるたびにアーキテクチャを再設計することなく、小規模なパイロットから大規模かつ複数アプリの展開へ移行できます。固定ハードウェアは利用急増時に障害や性能低下のリスクがあり、デスクトップ展開は個人利用向けであってエンタープライズ全体の展開には対応できず、オンプレミスクラスターへの依存と手動シャーディングはAzureのマネージドなスケーラビリティを活用する目的そのものを損ないます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 249,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "小売業のCEOが、『かっこいいAI機能をもっと速く作る』ではなく、なぜ正式な責任あるAIプログラムが必要なのかを尋ねています。AIトランスフォーメーションリーダーは、その核心的な理由をビジネス上の言葉で説明する必要があります。\n責任あるAIが重要である理由を最もよく説明する答えはどれですか。",
    "options": [
      { "letter": "A", "text": "チームがモデルサイズとベンチマークスコアの最大化だけに集中できるようにする", "isCorrect": false },
      { "letter": "B", "text": "人々と事業に対するリスクを体系的に管理しつつ、AIの成果に対する信頼を築く", "isCorrect": true },
      { "letter": "C", "text": "AIが作業を速くする限り、規制を無視できるようにする", "isCorrect": false },
      { "letter": "D", "text": "AIの意思決定に関する責任を、会社からモデルベンダーに移す", "isCorrect": false }
    ],
    "explanation": "責任あるAIの中心は、リスクの管理と信頼の構築です。潜在的な害を特定し、AIが信頼性・安全性を保って動作することを確保し、プライバシーを保護し、システムを透明かつ説明可能にします。これをうまく行うことで顧客や従業員を守り、AIによる意思決定への信頼を高め、採用と長期的なビジネス価値にとって不可欠です。技術的な性能だけに目標を絞ると人々への実際の影響を無視してしまい、責任あるAIを規制の対極と捉えるのは誤りで、実際には法令・規制・倫理上の期待に応える助けとなります。また責任の所在をベンダーに移すという考え方は逆で、組織自身がAIの成果に責任を持ち続けることを強化するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 250,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoは、社内ITサポート向けの生成AIアシスタントを試験運用しています。チームは、数千件の過去のチケット記録があるにもかかわらず、モデルが一般的な問題に対して誤った回答をすることが多いことに気づきました。調査の結果、多くのチケットが不完全で、ラベル付けが一貫しておらず、重複エントリも含まれていることがわかりました。\nモデルの性能を改善するために、AIチームは何を優先すべきですか。",
    "options": [
      { "letter": "A", "text": "モデルサイズを大きくし、現在のデータセットはそのまま使う", "isCorrect": false },
      { "letter": "B", "text": "既存のノイズの多いデータに基づいて、より多くの合成チケットを生成する", "isCorrect": false },
      { "letter": "C", "text": "再学習の前に、既存のデータセットをクリーニング、重複排除、再ラベル付けする", "isCorrect": true },
      { "letter": "D", "text": "モデルが直近のチケットだけに集中するよう、プロンプトを短くする", "isCorrect": false }
    ],
    "explanation": "核心的な問題はデータ量やモデルサイズではなく、データ品質です。クリーニング、重複排除、ラベルの修正を行うことで、モデルが学習する情報の質が向上し、単にモデルを大きくしたりノイズの多いデータを追加したりするよりも通常は良い性能が得られます。質の低いデータでモデルサイズを増やすとエラーが増幅されかねず、ラベルの不整合や欠落情報には対処できません。ノイズの多いデータから生成された合成データは同じ問題を再現しやすく、モデルの挙動を悪化させる可能性があります。プロンプトを短くしても、モデルの応答の仕方は変わるかもしれませんが、根本的な学習データの品質問題は解決しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 251,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "医療プロバイダーは、臨床意思決定支援、患者向けチャットボット、社内生産性Copilotなど、複数のAIシステムを計画しています。経営層は安全性、バイアス、規制上のリスクを懸念しており、責任あるAIがローンチ時の一度限りの倫理レビューを超えてどのように役立つのかを尋ねています。\nソリューションのライフサイクル全体にわたって責任あるAIが重要である理由を最もよく表す答えはどれですか。",
    "options": [
      { "letter": "A", "text": "データサイエンスチームが一度だけ完了し、あとは保管しておくチェックリストを提供する", "isCorrect": false },
      { "letter": "B", "text": "影響を考慮せず、モデルをできる限り頻繁に再学習できるようにする", "isCorrect": false },
      { "letter": "C", "text": "AIの意思決定に非技術系ステークホルダーが関与しないようにする", "isCorrect": false },
      { "letter": "D", "text": "設計からデプロイ、運用まで、ガバナンス、リスク評価、モニタリングを組み込む", "isCorrect": true }
    ],
    "explanation": "責任あるAIは一度限りのチェックボックス作業ではなく、継続的なガバナンスのアプローチです。部門横断のステークホルダーを集めて影響を評価し、許容される用途を定義し、ガードレールを設定し、本番環境での挙動をモニタリングし、データ・モデル・規制の変化に応じてシステムを定期的に見直します。このライフサイクルの視点は、医療のような高リスク領域では特に重要です。静的なチェックリストに縮小すると継続的なモニタリング、影響評価、反復改善を見落とし、スピードだけを重視すると害の検討という責任あるAIの目的に反し、非技術系の関与を排除することは法務・コンプライアンス・セキュリティ・業務領域の専門家を含む部門横断的な監督の必要性に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 252,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは、Microsoft Teamsで多数のプロジェクト進捗会議を実施しています。プロジェクトマネージャーは、次のことができるCopilot体験を望んでいます。\n誰が何を言ったかを含めて、重要な議論のポイントを要約する\n人々が合意した点や意見が分かれた点を強調する\nアクションアイテムを提案し、会議についてのフォローアップの質問をできるようにする\n彼らは主にCopilot in ________を使ってこれを実現します。",
    "options": [
      { "letter": "A", "text": "Word", "isCorrect": false },
      { "letter": "B", "text": "Excel", "isCorrect": false },
      { "letter": "C", "text": "Outlook", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Teams", "isCorrect": true }
    ],
    "explanation": "Microsoft Teamsの会議におけるCopilotは、会議コンテンツを扱うことを目的に設計されており、重要な議論のポイントを要約し、合意や意見の相違があった領域を把握し、タスクやアクションアイテムを提案します。会議の設定によっては、参加者がリアルタイムまたは事後に会議について質問することも可能です。Wordは文書の作成・編集が中心でライブの会議討論を対象とせず、Excelはスプレッドシートでのデータ分析や数式が中心で会話形式の会議コンテンツを扱わず、Outlookはメールとカレンダーのワークフローが中心で、メッセージの要約はできてもTeams内の会議向けCopilot機能は提供しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 253,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あるステークホルダーが次のように述べています。\n『責任あるAIは、(害や非準拠などの)リスクを低減するだけでなく、ユーザーの信頼、システムの品質、導入といったビジネス成果の向上にも役立つ。』\nこれは責任あるAIに関する正確な見方ですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "責任あるAIは害やコンプライアンス上の問題を回避するのに確かに役立ちますが、それだけでなく、システムの信頼性向上、より包括的な体験、ユーザー信頼の向上、顧客・従業員・規制当局がAIシステムを採用・支持する意欲の向上といった、ポジティブな価値ももたらします。これらはすべて持続可能なビジネス価値に直接寄与します。これを否定すると、責任あるAIを利点のないコストだけの活動と見なすことになり、信頼・品質・公正性が採用やブランド評価、競争優位性をどのように直接支えているかを無視してしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 254,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Tradersの AI 評議会は、責任あるAIがどのように信頼を築くかを取締役会に説明したいと考えています。彼らは、システムの設計、テスト、展開の方法を導く、公平性、信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、アカウンタビリティといった原則を挙げています。\nこれらの原則を適用することで、AIシステムが________になることが保証されると説明しています。",
    "options": [
      { "letter": "A", "text": "常に人間の意思決定より速い", "isCorrect": false },
      { "letter": "B", "text": "完全に自律的で、人間の関与を一切必要としない", "isCorrect": false },
      { "letter": "C", "text": "信頼でき、組織の価値観に沿っており、人々や社会にとってより安全である", "isCorrect": true },
      { "letter": "D", "text": "どんな状況でも絶対に誤りを起こさない", "isCorrect": false }
    ],
    "explanation": "責任あるAIの原則は、影響評価、バイアステスト、人間の監督、透明性、強固なセキュリティといった具体的な実践に反映され、AIシステムをより信頼できるものにし、組織の価値観と一致させるのに役立ちます。完璧なシステムは存在しませんが、これらの実践は害の可能性と影響を減らし、AIによる意思決定を説明し正当化しやすくします。責任あるAIを速度と同一視するのは誤りで、むしろ影響評価や人間の関与のために速度を落とす必要がある場合もあります。また完全自律を目指すのではなく適切な人間の監督を重視し、リスクは減らせてもすべての状況での誤りをゼロにすることを保証するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 255,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "正誤問題\n記述\n典型的なAzureのAIソリューションでは、Azure AI VisionはOCRと画像分析に主に使用され、Azure AI Searchはインデックス化されたコンテンツに対する検索・取得エンジンとして使用され、Azure AI Foundryはこれらのサービスをガバナンスの効いたAIアプリケーションやエージェントに統合するためのワークスペースとして使用されます。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは画像や文書の解析に重点を置き、テキスト抽出や視覚的特徴の検出を含みます。Azure AI Searchは、多くのAIアシスタントがコンテキストのために依存する全文検索、セマンティック検索、ベクトル検索といったインデックス化と検索の機能を提供します。Azure AI Foundryは、モデル、ツール、データを統合してエンドツーエンドのAIアプリケーションやエージェントを構築するための包括的なワークスペースとして機能し、ソリューション全体にセキュリティ、モニタリング、ガバナンスを適用します。これを誤りとすると、Vision、Search、Foundryがそれぞれ異なる主要目的に使われるという誤解を招き、Microsoftによるこれらのサービスの位置付けやドキュメントと一致しなくなります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 256,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contosoは、AIを活用したローン事前承認ツールを構築しています。初期テストでは、同程度の収入と信用履歴を持つ他グループと比較して、ある人口統計グループの申請者がより頻繁に拒否されることが示されています。AI評議会は、公平性と包括性の原則に沿ってチームが行動することを望んでいます。\nソリューションを責任あるAIの基準に合わせるために、チームが最初に行うべきことは何ですか。",
    "options": [
      { "letter": "A", "text": "全体の承認率だけを報告し、人口統計グループ間の差異は無視し、それ以外は何も含めない", "isCorrect": false },
      { "letter": "B", "text": "代表性のあるデータを使用し、グループ別に結果をテストし、差異が見つかった箇所に緩和策を適用する", "isCorrect": true },
      { "letter": "C", "text": "ベンダーの一般的な公平性に関する主張のみに依拠し、独自の検証は行わない", "isCorrect": false },
      { "letter": "D", "text": "バイアスの問題を完全に避けるため、高リスクとされるセグメントからの申請をすべてブロックする", "isCorrect": false }
    ],
    "explanation": "公平性と包括性を確保するとは、代表性のあるデータとセグメント別の評価を用いて、似た状況にある人々の間で結果が同等であるかを確認することを意味します。差異が見つかった場合は根本原因を調査し、データの不均衡を減らす、特徴量を見直す、閾値を調整する、プロセスを変更するといった緩和策を適用します。全体の承認率だけを見ることは潜在的な差別を隠してしまい、公平性チェックには明確にセグメント別の分析が必要です。ベンダーの主張は独自の検証の代わりにはならず、ベンチマークで『平均的に公平』なモデルでも、特定の集団やユースケースでは不公平に振る舞うことがあります。セグメント全体をブロックすることは包括的ではなく、それ自体が差別的になりうるため、根本的な公平性の問題を修正せずにAIの利用自体を避けているに過ぎません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 257,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ポリシーアシスタントを設計するチームは、モデルに特定の質問応答パターンに従わせたいと考えています。彼らは実際の質問をする前に、完全な質問応答の例を2つプロンプトに含め、モデルがその形式と口調を模倣できるようにします。\nこれは________プロンプティングの例です。",
    "options": [
      { "letter": "A", "text": "Few-shot", "isCorrect": true },
      { "letter": "B", "text": "Zero-shot", "isCorrect": false },
      { "letter": "C", "text": "Chain-of-thought", "isCorrect": false },
      { "letter": "D", "text": "Temperature-based", "isCorrect": false }
    ],
    "explanation": "実際のクエリの前に1つ以上の完全な例を提供することは、典型的なfew-shotプロンプティングの手法です。これらの例はモデルの重みを変更せずに、インコンテキストの学習として機能し、モデルに回答方法を示します。zero-shotプロンプティングは指示を与えますが例は提供しないため、これには当てはまりません。chain-of-thoughtプロンプティングはモデルに推論のステップを示すよう求めることに重点があり、単に例のパターンを真似ることとは異なります。temperature-basedはプロンプティングの手法ではなく、サンプリングパラメータの調整を指すものであり、インコンテキストの例を提供することとは関係ありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 258,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AIトランスフォーメーションリーダーが経営陣に次のように説明しています。\n『責任あるAIの基準を満たすには、公平性、信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、アカウンタビリティといった原則を、設計やデータ収集からデプロイ、モニタリング、廃止に至るまで、システムのライフサイクル全体にわたって適用しなければならない。』\nこの発言は正しいですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "責任あるAIは、ローンチ時の一度限りの倫理レビューだけではありません。公平性、信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、アカウンタビリティといった原則を、ユースケースのスコーピング、データの収集と準備、モデルの設計とテスト、ガードレールを備えたデプロイ、本番環境での挙動のモニタリング、リスクが変化した際のシステムの更新・廃止に至るまで、すべての段階に組み込むことを意味します。これを否定すると、責任あるAIの原則が(例えばモデル学習時など)一度だけ、あるいは技術的な工程にのみ適用されるという誤解を招き、ライフサイクル全体にわたる継続的なガバナンス、モニタリング、人間の監督を無視してしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 259,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ContosoはMicrosoft 365 Copilotや他のAIツールの展開を準備しており、経営層はAIチャンピオンプログラムを設立したいと考えていますが、その主な目的についてはまだ確信が持てていません。\nAIチャンピオンプログラムを最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "すべてのAI予算とベンダー契約を承認するグループ", "isCorrect": false },
      { "letter": "B", "text": "AIを推進し、同僚を指導し、現場の実際のインサイトをフィードバックする、意欲的なユーザーのコミュニティ", "isCorrect": true },
      { "letter": "C", "text": "AI関連の技術的インシデントの対応だけを行うヘルプデスクチーム", "isCorrect": false },
      { "letter": "D", "text": "AIポリシーを作成するが、エンドユーザーとは一切関わらない委員会", "isCorrect": false }
    ],
    "explanation": "AIチャンピオンプログラムとは、AIを推進し、良い使い方を示し、同僚を指導し、現場からのフィードバックを中央のAIプログラムに伝え返すことで導入を推進する、意欲的で影響力のあるユーザーのコミュニティです。彼らは中央のAIチームと日々のユーザーとの間の橋渡しとなり、AIを日常業務の中で現実のものにする手助けをします。予算やベンダー契約の承認は通常、財務や調達の仕事であってチャンピオンコミュニティの役割ではなく、インシデント対応はサポート機能の一部にすぎずチャンピオンの主な役割はむしろ変革の推進と定着支援にあり、ポリシーのみの委員会は現場から切り離されすぎており、チャンピオンが効果的なのは事業の中に組み込まれているためです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 260,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ContosoのCIOは、Wordでの文書作成、Outlookでのメールスレッド要約、Excelでのデータ分析、Teamsでのコラボレーションをすべての情報ワーカーに支援するCopilot体験を展開したいと考えています。コーディング支援やセキュリティ調査は必要ありません。\nこの要件に最も適合するCopilotの提供形態はどれですか。",
    "options": [
      { "letter": "A", "text": "GitHub Copilot", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365 Copilot", "isCorrect": true },
      { "letter": "C", "text": "Microsoft Security Copilot", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilot Studio", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、Microsoft Graphからの組織データとWebグラウンディングを活用し、Word、Excel、PowerPoint、Outlook、TeamsといったMicrosoft 365アプリ内での生産性向上を目的として設計されています。コーディングやセキュリティシナリオではなく、標準的な生産性スイート全体で日常業務を強化することが目的である場合、自然な選択肢です。GitHub Copilotは開発ツールやIDE内でコードの作成、理解、リファクタリングを支援する開発者向けであり、WordやOutlookでの一般的な生産性タスクを対象としていません。Microsoft Security Copilotはセキュリティ・IT運用チーム向けでインシデント対応、脅威ハンティング、態勢管理を目的としており、広範な情報ワーカーの生産性向けではありません。Microsoft Copilot Studioは業務データやチャネルに接続するエージェントを構築・カスタマイズするプラットフォームであり、拡張性・エージェント構築環境であって、主要なエンドユーザー向け生産性Copilotではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 261,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contosoは、すべてのナレッジワーカー向けに対象となるMicrosoft 365のビジネスライセンスを既に持っています。彼らが望むのは:\n追加コストなしで、全員に基本的なエンタープライズ対応のCopilot Chatを提供する\n少人数のパイロットグループには、ユーザー単位のサブスクリプションでMicrosoft 365 Copilotのフルアプリ内体験(Word、Excel、PowerPoint、Outlook、Teams)を提供する\nこれらの目標に最も適合するライセンス方式はどれですか。",
    "options": [
      { "letter": "A", "text": "Azure OpenAIの消費分のみを購入し、すべてのCopilot機能を削除する", "isCorrect": false },
      { "letter": "B", "text": "対象となるMicrosoft 365サブスクリプションに含まれるCopilot Chatを使用し、パイロットユーザー向けにMicrosoft 365 Copilotライセンスを月額で追加する", "isCorrect": true },
      { "letter": "C", "text": "Microsoft 365を完全にサードパーティ製AIスイートに置き換える", "isCorrect": false },
      { "letter": "D", "text": "すべてのユーザーに個別の従量課金制Azureサブスクリプションを提供し、Microsoft 365ライセンスは提供しない", "isCorrect": false }
    ],
    "explanation": "Contosoは、対象となるMicrosoft 365ビジネス/教育機関のサブスクリプション利用者に追加コストなしで含まれるCopilot Chatをベースラインとして使用し、より深いアプリ内のCopilot機能を必要とする少人数のグループ向けに、ユーザー単位の追加サブスクリプションとしてMicrosoft 365 Copilotを購入できます。これは、広くカバーする『Microsoft 365に含まれる』部分と、高度な機能が必要な場所での『月額ユーザー単位のアドオン』を組み合わせたものです。Azure OpenAIの消費分のみに絞る方法は、対象のMicrosoft 365サブスクリプションに既に含まれているCopilot Chatの価値を無視してしまい、サードパーティ製スイートへの置き換えは既存のMicrosoft 365への投資とガバナンスを放棄するもので目標に合致せず、個別の従量課金制サブスクリプションのみにすると管理負荷が高く、Microsoft 365 Copilotが最も価値を発揮する中核的なMicrosoft 365体験が失われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 262,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Fabrikamは、APIを使用してカスタムの生成AIアプリを構築しています。利用量は大きく変動し、ほとんどトラフィックのない週もあれば、キャンペーン中に大きく急増する週もあります。彼らが望むのは:\n固定のユーザー単位Copilotライセンスを避ける\nモデルが実際に処理したトークン数に対してのみ支払う\n需要に応じてスケールアップ・ダウンする\nこの要件に最も適合するライセンス/価格モデルはどれですか。",
    "options": [
      { "letter": "A", "text": "月額ユーザー単位のMicrosoft 365 Copilotアドオンライセンスのみ", "isCorrect": false },
      { "letter": "B", "text": "PCごとに一度インストールする固定の『使い放題』デスクトップライセンス", "isCorrect": false },
      { "letter": "C", "text": "APIを公開しない、組み込みのCopilot Chat体験", "isCorrect": false },
      { "letter": "D", "text": "Azure OpenAIまたはAzure AIサービスの従量課金制(消費ベース)モデル", "isCorrect": true }
    ],
    "explanation": "従量課金制(消費ベース)モデル(Azure OpenAIや他のAzure AIサービスなど)は、固定のユーザー単位Copilotライセンスにコミットせず、通常は1,000トークンあるいは呼び出し単位で利用量に応じて支払うことができます。これは、トラフィックが急増・急減するAPIベースの可変ワークロードへの要件に適合します。選択肢Aはユーザー単位のライセンスに重点を置いたもので、アプリ内の生産性シナリオには最適ですがAPIワークロードや変動するトラフィックには適しません。選択肢Bはクラウドのモデル利用やトークン課金とは無関係な従来型のデスクトップライセンスです。選択肢CはMicrosoft 365の体験の中でチャット機能を提供しますが、カスタムアプリのAPIレベルの制御や使用量ベースの課金には対応しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 263,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AIリードが社内の関係者にCopilotのライセンスについて次のようにまとめています。\n『エンタープライズ保護機能付きのCopilot Chatは、対象となるMicrosoft 365ビジネスまたは教育機関ライセンスを持つユーザーに追加コストなしで含まれます。しかし、Word、Excel、PowerPoint、Teamsなどのアプリ内でのMicrosoft 365 Copilotのフル体験には、追加のユーザー単位サブスクリプションが必要です。』\nこの発言は正しいですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "現在のライセンスでは、既存のサブスクリプションに追加コストなしで含まれるエンタープライズ対応のAIチャットであるCopilot Chatと、対象のMicrosoft 365プラン向けにユーザー単位の別アドオンとしてライセンスされる、より豊富なアプリ内Copilot体験であるMicrosoft 365 Copilotが区別されています。これを否定すると、Copilot Chatが対象のMicrosoft 365サブスクリプションに含まれていない、あるいはMicrosoft 365 Copilotのフル体験に追加ライセンスが不要であるという、現在のライセンス方針と矛盾する主張になります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 264,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Tradersは、個々のパワーユーザーに次のものを簡単に提供する方法を望んでいます。\nフルセットのMicrosoft 365アプリ(Word、Excel、PowerPoint、Outlookなど)\nユーザーあたりの予測可能な月額コストでの高度なCopilot機能\n2つの別個の製品ではなく、Microsoft 365とCopilotを1つにまとめた単一のサブスクリプション\nこのニーズに最も適合するのは________モデルです。",
    "options": [
      { "letter": "A", "text": "クラウドサービスを含まない、一度払いの永続的なデスクトップライセンス", "isCorrect": false },
      { "letter": "B", "text": "純粋な従量課金制のトークン課金のみ", "isCorrect": false },
      { "letter": "C", "text": "Copilot機能を含む月額ユーザー単位のMicrosoft 365サブスクリプション", "isCorrect": true },
      { "letter": "D", "text": "本番環境への移行パスのない無料トライアルライセンス", "isCorrect": false }
    ],
    "explanation": "Tailwind Tradersが求めているのは、既にCopilot機能を含んだ月額ユーザー単位のMicrosoft 365サブスクリプションであり、予測可能な定期コストと、Officeアプリと高度なAIを1つにまとめたプランを提供します。これは、Microsoft 365とCopilotの機能が別々に管理されるのではなく、単一のサブスクリプションとしてパッケージ化された提供形態に合致します。選択肢Aは従来の永続ライセンスを表しており、クラウドベースのCopilot機能や定期サブスクリプション課金には対応しません。選択肢Bは消費のみの課金に重点を置いており、個々のユーザー向けにMicrosoft 365とCopilotをまとめるものではありません。選択肢Dは本質的に一時的なものであり、継続的で本番運用可能なプランという要件を満たしません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 265,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso Logisticsは、Azure上で『Operations Assistant』を設計しています。チームが望むのは:\n倉庫スタッフが配送ラベルや手書きメモの写真をアップロードし、テキストを抽出できるようにする\n管理者が自然言語クエリを使ってSOP、インシデントレポート、ナレッジ記事を検索できるようにする\n中央のITチームに、このアシスタントのモデル設定、データソースの接続、ガバナンス管理を行う単一の場所を提供する\n彼らはAzure AI Vision、Azure AI Search、Azure AI Foundryを検討しています。\n各サービスを主な役割に最も適切に対応させる選択肢はどれですか。",
    "options": [
      { "letter": "A", "text": "OCRにAzure AI Searchを、文書のインデックス化にAzure AI Visionを使用し、Azure AI Foundryは課金のためだけに使用する", "isCorrect": false },
      { "letter": "B", "text": "画像とテキストの抽出にAzure AI Visionを、文書に対する検索にAzure AI Searchを使用し、Azure AI Foundryをアシスタントの構築とガバナンスのためのワークスペースとして使用する", "isCorrect": true },
      { "letter": "C", "text": "Azure AI Visionを主要な検索エンジンとして、Azure AI SearchをチャットUIのホスティングに使用し、Azure AI FoundryをネットワーキングとVNet設定に使用する", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Visionで言語モデルを学習し、Azure AI Searchでコンテンツを翻訳し、Azure AI Foundryで文書を保存する", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは、印刷物や手書き文字のOCRによるテキスト抽出やオブジェクト検出を含め、画像や文書の解析を目的として設計されています。Azure AI Searchは、SOPやインシデントレポートなどの文書に対して自然言語、セマンティック、ベクトル検索をサポートする、インデックス化と検索のためのエンタープライズ向け検索エンジンです。Azure AI Foundryは、チームがこれらのサービスを組み合わせてAIアプリケーションやエージェントを構築し、モデルやツールを設定し、ガバナンスとモニタリングを適用するための統合ワークスペースとして機能します。これらの役割を入れ替えたり、Visionを検索エンジンやUIホスティングとして扱ったり、Foundryを単なる課金やネットワーキング、文書保存のレイヤーとして扱ったりすることは、それぞれのサービスの実際の役割とは一致しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 266,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamのアーキテクチャチームは、社内ユーザーが次のような質問をできるように、検索拡張生成(RAG)パターンを実装しています。\n『過去1年間でLine 3に関連する安全事故を表示し、どのように解決されたかを教えてください。』\n彼らは、構造化・非構造化コンテンツ(チケット、マニュアル、レポート)をインデックス化し、全文検索、セマンティック検索、ベクトル検索をAPIとしてAIアシスタントに公開できるクラウド検索サービスを必要としています。\n空欄を埋めてください。\nこの検索・取得機能を最もよく提供するAzureサービスは__________です。",
    "options": [
      { "letter": "A", "text": "Azure AI Vision", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Foundry", "isCorrect": false },
      { "letter": "C", "text": "Azure AI Search", "isCorrect": true },
      { "letter": "D", "text": "Azure AI Translator", "isCorrect": false }
    ],
    "explanation": "Azure AI SearchはAzureにおける専用の検索・取得サービスです。構造化・非構造化コンテンツをインデックス化し、全文検索、セマンティック検索、ベクトル検索をサポートするAPIを公開します。これは、モデルが回答を生成する前に関連するコンテキストを取得する必要があるRAGソリューションにまさに必要なものです。Azure AI VisionはOCRやオブジェクト検出など画像や文書の解析に重点を置き、テキスト、チケット、マニュアルに対する汎用的な検索インデックスは提供しません。Azure AI FoundryはAIアプリケーションやエージェントを構築、展開、運用するための統合プラットフォームであり、通常は検索レイヤーとしてAzure AI Searchを利用する側であって、それを置き換えるものではありません。Azure AI Translatorは言語翻訳を提供するものであり、文書に対するエンタープライズ検索・取得とは異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 267,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Fabrikamは、カスタマーサポート担当者向けの生成AIアシスタントをローンチしています。要件には以下が含まれます。\nモデルが顧客に安全でない、または許可されていないコンテンツを返さないようにする\nプロンプトと出力内の個人データを保護する\n認可されたスタッフのみがシステムとそのログにアクセスできるようにする\nインシデント発生時にAI支援による応答を追跡・レビューする手段を提供する\n責任あるAIの基準に最も適合するアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "モデルが『回答を改善するため』に顧客の詳細情報を添えて任意の外部Webサイトを呼び出せるようにする", "isCorrect": false },
      { "letter": "B", "text": "個人データがどこにも保存されないよう、すべてのログ記録を無効化する", "isCorrect": false },
      { "letter": "C", "text": "外部ユーザーが問題を見つけやすくするため、会話ログを公開する", "isCorrect": false },
      { "letter": "D", "text": "コンテンツフィルター、データ最小化、アクセス制御、堅牢な監査を組み合わせる", "isCorrect": true }
    ],
    "explanation": "信頼性、安全性、プライバシー、セキュリティ、アカウンタビリティに関する責任あるAIの基準を満たすには、コンテンツフィルターや安全性レイヤー、個人情報のデータ最小化とマスキング、強力なアクセス制御、問題発生時にレビュー・対応できる監査可能なログといった複数の管理策の組み合わせが必要です。顧客の詳細情報を任意の外部サイトに送信することはプライバシーとセキュリティを損ない、データ漏えいのリスクを高めます。ログ記録を無効化すると、害を調査したりシステムを改善したりするための重要なアカウンタビリティと安全性の仕組みが失われます。会話ログを公開することはプライバシーを侵害し、機密データを露出させる可能性があり、セキュリティおよび機密保持の義務に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 268,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersのトランスフォーメーションリーダーは、業務ユーザー向けのガイダンスを作成しています。\n『Webと業務コンテンツを組み合わせた、引用付きの深く多段階のレポートが必要な場合は________を使用してください。\n添付されたデータセットを分析し、グラフを生成し、データドリブンな仮説を検証したい場合は________を使用してください。』\nこの文を最もよく完成させる組み合わせはどれですか。",
    "options": [
      { "letter": "A", "text": "Researcher、Analyst", "isCorrect": true },
      { "letter": "B", "text": "Analyst、Researcher", "isCorrect": false },
      { "letter": "C", "text": "Researcher、標準のCopilot Chat", "isCorrect": false },
      { "letter": "D", "text": "Analyst、Copilot Studio", "isCorrect": false }
    ],
    "explanation": "Researcherは複数のソースにわたる深い調査を行うために作られており、より多くの時間をかけて推論し、構造化された根拠付きのレポートを返します。これは、Webと業務コンテンツを組み合わせた『多段階』の分析にまさに合致します。一方Analystは、添付されたデータファイルを直接扱うことに重点を置き、テーブルの探索、傾向の発見、セグメントの比較、データが示す内容についてのグラフや説明の生成を行います。これは文の後半にある、データセットの分析と仮説検証に合致します。この組み合わせを逆にすると意図された役割が反転してしまい、Analystは複数ソースの調査レポート作成には適さず、Researcherはテーブル中心の分析やグラフ作成の主要なツールではありません。標準のCopilot Chatは単純な質問には対応できますが専用の『データアナリスト』エージェントとしては位置付けられておらず、Copilot Studioはカスタムコパイロットやエージェントを構築・管理する環境であって、既定の深い調査やデータ分析エージェントではないため、どちらの要件にも合致しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 269,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoの人事チームは、Word と Outlook の中で直接、求人票の作成や社内ポリシー文書の書き直しを支援してほしいと考えています。彼らにはAIエンジニアリングチームがなく、モデル、プロンプト、インフラの管理を避けたいと考えています。\n彼らが最初に使うべき生成AIソリューションはどれですか。",
    "options": [
      { "letter": "A", "text": "Azure Machine Learningを使用してカスタムモデルを学習する", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Copilot for Microsoft 365を使用する", "isCorrect": true },
      { "letter": "C", "text": "カスタムWebアプリの背後にAzure OpenAIモデルを展開する", "isCorrect": false },
      { "letter": "D", "text": "セマンティックランキングのみでAzure AI Searchを設定する", "isCorrect": false }
    ],
    "explanation": "最適な選択は、既存のMicrosoft 365アプリに直接組み込まれ、カスタム開発を必要とせず、それでも強力な生成機能を提供するソリューションです。Microsoft Copilot for Microsoft 365はまさにこれを実現し、最小限の設定でWord、Outlookなどの生産性ツール内でコンテンツ生成、書き直し、要約を可能にします。Azure Machine Learningでカスタムモデルを学習させることはこのシナリオには過剰であり、データサイエンスのスキルとインフラ管理を必要とします。カスタムWebアプリの背後にAzure OpenAIを展開する方法は柔軟性がありますが、人事チームにはない開発者の労力と統合作業を要します。セマンティックランキング付きのAzure AI Searchは検索の関連性を改善しますが、コンテンツの生成的な書き直し自体は行いません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 270,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "健康保険会社は、申請者の年齢、診断コード、請求金額、プロバイダー履歴などの項目に基づいて、受け付けた保険金請求を自動的に「高リスク」または「標準」としてフラグ付けしたいと考えています。履歴データには、各請求が後に不正と確認されたかどうかを示すラベルが既に含まれています。\nこのビジネスニーズに最も適したモデルの種類はどれですか。",
    "options": [
      { "letter": "A", "text": "請求金額を予測する回帰モデル", "isCorrect": false },
      { "letter": "B", "text": "ラベル付けされた結果を使用する分類モデル", "isCorrect": true },
      { "letter": "C", "text": "請求データ内の隠れたグループを発見するクラスタリングモデル", "isCorrect": false },
      { "letter": "D", "text": "テスト用に新しい請求の説明文を生成する生成モデル", "isCorrect": false }
    ],
    "explanation": "このシナリオでは、ラベル付けされた過去の事例から離散的なカテゴリ(「高リスク」か「標準」か)を予測するため、分類モデルが適しています。すでに不正か否かの結果ラベルがあるため、教師あり学習を使って新しい請求をリスク区分に分類し、審査の優先順位付けに活用できます。回帰は連続値を予測するものであり、クラスタリングはラベルがない場合に自然なグループを発見する手法で、生成モデルはテスト用データの生成には有効でも、実際の請求を分類する業務ニーズには直接応えません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 271,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "企業全体で生成AIの導入を計画する中で、あなたはCIOに対して、基盤モデルがなぜ戦略的に重要なのかを説明しています。CIOは、これらのモデルがContoso独自のドメインに合わせて調整される前に、通常どのように準備されるのかを知りたいと考えています。\n空欄を埋めてください:\n多くの生成AIソリューションで使用される基盤モデルは、企業固有の用途に適応させる前に、通常は______。",
    "options": [
      { "letter": "A", "text": "手動のルールのみで設定される", "isCorrect": false },
      { "letter": "B", "text": "単一の狭いドメインに限定される", "isCorrect": false },
      { "letter": "C", "text": "部門ごとの小さな業務要件ごとに毎回ゼロから再学習される", "isCorrect": false },
      { "letter": "D", "text": "大規模で広範なデータで事前学習され、その後特定のタスク向けに微調整される", "isCorrect": true }
    ],
    "explanation": "現代の生成AI戦略は、多様で大規模なデータセット(広範なWebデータや企業データなど)で事前学習された基盤モデルに大きく依存しています。組織はその後、微調整、プロンプトエンジニアリング、「自社データの活用」といった手法でモデルを自社の用途に適応させ、ゼロから作り直すわけではありません。このパターンを理解することは、生成AIを大規模に展開する際のビジネスケース、価値実現までの時間、ガバナンスモデルを支える基盤となります。手動ルールの設定はエキスパートシステムの話であり、基盤モデルは本来汎用的であり、要件ごとに毎回ゼロから再学習するのは非現実的にコストと時間がかかります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 272,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ContosoのAIトランスフォーメーションリーダーとして、規制関連文書を要約する生成AIアシスタントを試験導入しています。テスト中、このアシスタントが実際には存在しない条項や引用を自信満々に作り出すことに気づき、レビュー担当者も最初はその誤りに気づきませんでした。\nリーダーシップの観点から、この挙動が示す主な課題は何ですか。",
    "options": [
      { "letter": "A", "text": "データプライバシーの漏えい", "isCorrect": false },
      { "letter": "B", "text": "プロンプトインジェクション攻撃", "isCorrect": false },
      { "letter": "C", "text": "出力におけるハルシネーション(幻覚)や捏造", "isCorrect": true },
      { "letter": "D", "text": "単一クラウドプロバイダーへのベンダーロックイン", "isCorrect": false }
    ],
    "explanation": "生成AIシステムは、自信を持って提示されるものの誤っていたり根拠のない内容、いわゆるハルシネーション(幻覚)や捏造を生み出すことがあります。これは信頼性に関わる中核的な課題であり、特に規制、医療、金融のような高リスク領域では、権威的に見えても事実と異なる内容が生まれる可能性があるため、評価、根拠確認、人によるレビューを運用モデルに組み込む必要があります。データ漏えいや不正な指示によるプロンプトインジェクション、ベンダーロックインは、このシナリオで説明されている挙動の本質的な問題ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 273,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "FabrikamはRAG(検索拡張生成)パターンを「ポリシーアドバイザー Copilot」に実装しようとしています。彼らが求めているのは次のような検索サービスです。\nPDF、ナレッジ記事、チケット、メールをインデックス化できる\n全文検索、セマンティック検索、ベクトル/ハイブリッド検索をサポートする\nCopilotが回答を生成する前に関連するチャンクを取得するために呼び出せるAPIを公開する\n空欄を埋めてください:\nこの検索・取得機能を最もよく提供するAzureサービスは__________です。",
    "options": [
      { "letter": "A", "text": "Azure AI Vision", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Search", "isCorrect": true },
      { "letter": "C", "text": "Azure AI Foundry", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Translator", "isCorrect": false }
    ],
    "explanation": "Azure AI Searchは、異種のコンテンツをインデックス化し、全文検索やセマンティック・ベクトル検索などの高度なクエリ機能を提供する専用の検索・取得サービスです。RAGアーキテクチャにおいて、アプリケーションやCopilotの下層に位置する検索レイヤーとして、モデルが応答を生成する前に関連する文書やパッセージを提供する役割を担います。Azure AI Visionは画像のOCRや解析が専門であり、Azure AI Foundryはこうした検索サービスを組み込んでアプリを構築・運用する統合ワークスペースであり、Azure AI Translatorは言語翻訳に特化しているため、いずれも検索・取得エンジンそのものの役割は果たしません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 274,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoは、財務・人事・カスタマーサービス向けのCopilotなど、複数の影響度の高いAIプロジェクトを検討しています。取締会メンバーはこれを支持していますが、適切に保護されない場合、AIによって攻撃対象領域やデータ漏えいのリスクが増大することを懸念しています。\nビジネスの観点から、これらの取り組みにとって「セキュアなAI」が重要である理由を最もよく説明しているのはどれですか。",
    "options": [
      { "letter": "A", "text": "従業員が自由にAIモデルを改変して実験を加速できるようにする", "isCorrect": false },
      { "letter": "B", "text": "コンプライアンス義務を無視してより速く動けるようにする", "isCorrect": false },
      { "letter": "C", "text": "モデルの応答速度(レイテンシ)を下げることだけに焦点を当てる", "isCorrect": false },
      { "letter": "D", "text": "AI主導のプロセスにおける信頼性、回復力、コンプライアンスを維持する", "isCorrect": true }
    ],
    "explanation": "セキュアなAIは、AIが重要な業務プロセスに組み込まれるにつれて、顧客・規制当局・従業員からの信頼を維持するために中心的な役割を果たします。データ漏えい、悪用、規制違反といったリスクを管理することで、組織は回復力やブランドの信頼性、法的立場を損なわずにAI活用を拡大できます。従業員が自由にモデルを改変できる状態はむしろリスクを高め、コンプライアンスを無視することは規制当局の期待に反し、レイテンシの最適化は重要ですが取締会レベルでの最大の論点ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 275,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ContosoのAIトランスフォーメーションリーダーとして、新しい「ポリシーCopilot」が基盤となるLLMのみを使うべきか、Contosoの社内SharePointポリシーに基づいてグラウンディング(根拠付け)すべきかを尋ねられています。事業責任者は複数の期待事項を挙げています。\n汎用モデルのみのアプローチではなく、グラウンディングされたソリューションを正当化する最も明確なビジネス要件はどれですか。",
    "options": [
      { "letter": "A", "text": "「Copilotは多言語で利用できるべきだ」", "isCorrect": false },
      { "letter": "B", "text": "「回答は最新の社内ポリシーを反映し、情報の出典を示す必要がある」", "isCorrect": true },
      { "letter": "C", "text": "「将来的に異なるモデルサイズを試してみたい」", "isCorrect": false },
      { "letter": "D", "text": "「インターフェースは既存の社内ポータルの見た目に合わせるべきだ」", "isCorrect": false }
    ],
    "explanation": "グラウンディングとは、モデルの出力を権威ある企業データに結びつけ、多くの場合、ユーザーが情報の出典を確認できるよう引用を示すことを指します。事業側が「回答は最新の社内ポリシーを反映し、出典を示す必要がある」と要求する場合、それは「自社データの活用」やRAG型アーキテクチャを通じて社内コンテンツを統合する明確な要件です。多言語対応やモデルサイズの実験、UIのブランディングはグラウンディングの必要性を直接示すものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 276,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamは、福利厚生・休暇・評価制度に関する質問に回答できるグラウンディングされた「HR Copilot」を計画しています。HR部門は、ユーザーは既存システムでアクセスが許可されている文書のみに基づく回答を見るべきであり、現行のアクセス規則を尊重する必要があると強く主張しています。\n空欄を埋めてください:\nビジネス要件の観点から、このグラウンディングソリューションは______をサポートする必要があります。",
    "options": [
      { "letter": "A", "text": "リージョン間でのGPUの自動スケーリング", "isCorrect": false },
      { "letter": "B", "text": "マーケティングキャンペーン用の再利用可能なプロンプトテンプレート", "isCorrect": false },
      { "letter": "C", "text": "既存の業務ロールに合わせたきめ細かいアクセス制御", "isCorrect": true },
      { "letter": "D", "text": "管理されていない個人デバイスでのオフライン利用", "isCorrect": false }
    ],
    "explanation": "HR部門が「ユーザーは既に許可されている情報しか見てはならない」と求めるとき、それはグラウンディング層においてきめ細かくロールに連動したアクセス制御を実装する要件を定義していることになります。検索システムは既存の権限設定(Azure ADグループやHR専用ライブラリなど)を尊重し、グラウンディングが広範な対象者に機密情報を露出させる「裏口」にならないようにする必要があります。GPUのスケーリングやプロンプトテンプレート、管理外デバイスでのオフライン利用は、この核心的な要件には関係しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 277,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは営業チーム向けにグラウンディングされた「Product Knowledge Copilot」を展開しました。経営層は今、これを外部パートナーに拡大するかどうかを検討しています。彼らは次の点を明示しています。\n営業担当者は、質問への回答にどの製品文書が使用されたかを確認できる必要がある。\nAIチームは、検索の品質や回答の正確性を継続的に評価できる必要がある。\nAIトランスフォーメーションリーダーとして、グラウンディングソリューションを定義する際に重視すべき要件を最もよく表しているのはどれですか。",
    "options": [
      { "letter": "A", "text": "インフラコストを抑えるためにインデックス更新の頻度を最小化する", "isCorrect": false },
      { "letter": "B", "text": "アーキテクチャを簡素化するために検索アルゴリズムを単一のものだけ使用する", "isCorrect": false },
      { "letter": "C", "text": "事実の正確性よりも創造的で自由な回答を優先する", "isCorrect": false },
      { "letter": "D", "text": "回答から根拠となる文書までのエンドツーエンドの追跡可能性を提供する", "isCorrect": true }
    ],
    "explanation": "事業側が求めているのは実質的に追跡可能性と評価可能性です。ユーザーはどの文書が使われたかを確認でき、AIチームは時間を通じて回答品質を測定できる必要があります。グラウンディングソリューションは、引用や文書IDの提示、正解データセットや検索精度指標などの評価の仕組みを備えるべきです。更新頻度を下げることは鮮度を損ない、検索アルゴリズムを単一化すると品質が下がる恐れがあり、創造的な回答を優先することは製品知識のような事実重視の領域には適していません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 278,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoの法務部門は契約テンプレートやコンプライアンスプレイブックを頻繁に更新しています。あなたはグラウンディングされた法務Copilotを提案しました。あるステークホルダーは次のように主張しています。\n「初期導入時に一度モデルをグラウンディングすれば、基盤モデルは時間とともにプロンプトから新しいルールを学習するため、インデックスやデータ接続を最新の状態に保つ業務上の必要はない。」\nこの発言は、法務のような急速に変化する領域でのグラウンディングに関する典型的なビジネス要件と一致していますか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "法務のように変化の速い領域では、インデックスやデータ接続を継続的に最新化することが不可欠です。基盤モデル自体は通常のプロンプトのやり取りから新しい社内ルールを自動的に学習するわけではなく、古い契約条項やポリシーに基づいて回答してしまう危険があります。グラウンディングは一度限りの作業ではなく、継続的な更新プロセスとして運用する必要があります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 279,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoは世界中の工場で数千台のIoT対応機械を稼働させています。故障はまれですが発生すると高コストであり、履歴データはほとんどがタイムスタンプ付きのセンサー読み取り値で、故障イベントはごくわずかしか記録されていません。経営層は、明示的な故障ラベルがない場合でも、エンジニアが大きな問題が発生する前に機械を点検できるように、センサーデータの異常なパターンを自動的に検出したいと考えています。\nこのビジネスニーズに最も適したモデルの種類はどれですか。",
    "options": [
      { "letter": "A", "text": "各読み取り値を正常または故障としてラベル付けする二項分類器", "isCorrect": false },
      { "letter": "B", "text": "機械を行動パターンごとにグループ化するクラスタリングモデル", "isCorrect": false },
      { "letter": "C", "text": "センサーストリームのための時系列異常検知モデル", "isCorrect": true },
      { "letter": "D", "text": "生産レポートを要約するテキスト要約モデル", "isCorrect": false }
    ],
    "explanation": "これは、概ね正常な時系列データの中にまれで影響の大きいイベントが存在する典型的な異常検知のシナリオです。時系列異常検知モデルは、季節性や傾向、通常範囲といった典型的なパターンを学習し、多数のラベル付き故障データを必要とせずにスパイクや急落、通常と異なる信号の組み合わせを異常として検知できます。二項分類器は十分なラベル付き故障例を前提とし時系列パターンを捉えにくく、クラスタリングは機械をグループ化できてもストリーミングデータの異常を直接検知せず、要約モデルはテキストを対象とするため、いずれも早期警戒の要件には適しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 280,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは新しいAI評議会の憲章を起草しています。複数の役割が提案されていますが、AIトランスフォーメーションリーダーとして、憲章が戦略・監督・整合に焦点を当て、他の場所でより適切に処理できる業務には関与しないようにする必要があります。\nAI評議会の中核的な権限に含めるべき最も適切な責務はどれですか。",
    "options": [
      { "letter": "A", "text": "Copilot関連のヘルプデスクチケットをすべて手動で振り分ける", "isCorrect": false },
      { "letter": "B", "text": "AI原則を定義し、高リスクの使用事例を承認し、AIロードマップを事業戦略に整合させる", "isCorrect": true },
      { "letter": "C", "text": "すべてのチームのAzureサブスクリプションとリソースグループを管理する", "isCorrect": false },
      { "letter": "D", "text": "すべてのAIスクラムチームのスプリント計画を直接管理する", "isCorrect": false }
    ],
    "explanation": "適切に設計されたAI評議会は、AI原則を策定し、高リスクシナリオのガバナンスを決定し、AIロードマップを企業戦略に整合させる責任を負います。これにより投資が調整され、責任あるAIの要件が組み込まれ、主要な取り組みに対する明確なスポンサーシップと責任の所在が確保されます。ヘルプデスク業務はサポート部門の役割であり、サブスクリプション管理はクラウド運用・プラットフォームガバナンスの役割、スプリント計画はデリバリーチームの役割であり、評議会がこれらを担うと戦略的な方向付けではなく実務の過干渉になってしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 281,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersのトランスフォーメーションリーダーは、業務部門向けの社内ガイダンスを作成しています。\n「Web上の情報と自分のファイルやメールを組み合わせ、複数のステップを経る深いリサーチを行い、引用付きで共有可能なレポートにまとめたい場合は、_________を使用してください。」\nこの文を最もよく完成させる選択肢はどれですか。",
    "options": [
      { "letter": "A", "text": "Analyst", "isCorrect": false },
      { "letter": "B", "text": "Copilot Studio", "isCorrect": false },
      { "letter": "C", "text": "Researcher", "isCorrect": true },
      { "letter": "D", "text": "標準のCopilot Chat", "isCorrect": false }
    ],
    "explanation": "Researcherは複雑なリサーチタスクに特化したエージェントで、Copilotにウェブと業務コンテンツの両方を参照させ、複数ステップで推論させ、デッキや文書にそのまま活用できるような引用付きの構造化された出力(ブリーフィングやレポートなど)を返させることができます。これは「複数ステップのリサーチを経て共有可能な引用付きレポートを作る」という記述に正確に合致します。Analystはデータセットの分析やグラフ生成に特化し、Copilot Studioはカスタムコパイロットの設計・管理を行うビルダー環境であり、標準のCopilot Chatは単発の簡単な質問に適していて、複数ソースを体系的に統合するリサーチには最適化されていません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 282,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "FabrikamはAI導入チームを編成しています。CTOは「これは単なるツール展開に過ぎない」として、事業部門を含めず「IT内の小さな技術グループ」にすべきだと提案しています。AIトランスフォーメーションリーダーとして、あなたはより広い構成を主張します。\n空欄を埋めてください:\n組織全体でのAI導入を支えるために、導入チームは______べきです。",
    "options": [
      { "letter": "A", "text": "財務部門の上級役員のみで構成する", "isCorrect": false },
      { "letter": "B", "text": "主に外部コンサルタント、ベンダー、システムインテグレーターで構成する", "isCorrect": false },
      { "letter": "C", "text": "事業側のステークホルダーを含まないITアーキテクトのみに限定する", "isCorrect": false },
      { "letter": "D", "text": "事業、IT、人事、広報、チェンジマネジメントのリーダーを集結させる", "isCorrect": true }
    ],
    "explanation": "効果的な導入チームは職能を横断する必要があります。成果を担う事業部門のリーダー、プラットフォームを理解するITやCoEの担当者、スキルや組織への影響を扱う人事・学習パートナー、エンゲージメントを推進する広報・チェンジマネジメントの専門家です。この組み合わせによって、導入の波や役割別研修、各部門に響くメッセージングを設計できます。財務のみ、外部パートナーのみ、ITのみの構成では、他部門の実情を代弁できず、内部の所有意識や事業成果への注力が弱まってしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 283,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ContosoはAzure AIサービスを呼び出す社内「AI Copilot」Webアプリを構築しています。CISOは、集中管理、ゼロトラストとの統合、アプリ設定内へのシークレットのハードコーディング回避を求めています。\nAzure AIサービスに対する認証の推奨プラクティスに最も合致する要件はどれですか。",
    "options": [
      { "letter": "A", "text": "すべての環境でアプリ設定に共有サブスクリプションキーを使用する", "isCorrect": false },
      { "letter": "B", "text": "社内ネットワーク内からの匿名アクセスを許可する", "isCorrect": false },
      { "letter": "C", "text": "ローテーションを容易にするためにAPIキーをクライアント側のJavaScriptに格納する", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Entra IDのロールとマネージドIDを使用する", "isCorrect": true }
    ],
    "explanation": "Microsoft Entra IDとマネージドIDを使用することで、コードや設定にキーを埋め込まずにAzure AIサービスに対して認証できます。これにより集中的なポリシー管理、条件付きアクセス、最小権限のロール設定、App ServiceやFunctionsなどのコンピューティングサービスからのキーレス認証が可能になり、ネットワークの位置を信頼せずすべての呼び出しを認証・認可するというゼロトラストの考え方に合致します。サブスクリプションキーは漏えいしうる共有シークレットであり、社内ネットワーク内なら安全という前提はゼロトラストに反し、クライアント側JavaScriptへのキー格納はすべてのブラウザセッションにキーを露出させる重大なアンチパターンです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 284,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamは機密性の高い顧客データを扱うAzure OpenAIの利用を検討しています。経営陣は、パイロットを承認する前に、プラットフォームおよび自社の設計からどのような基本的な保証を期待すべきかを尋ねています。\n空欄を埋めてください:\nデータセキュリティの観点から、このAIソリューションは______べきです。",
    "options": [
      { "letter": "A", "text": "詳細なトラブルシューティングのためにプロンプトを平文のログに保存する", "isCorrect": false },
      { "letter": "B", "text": "転送中および保存時のデータを暗号化し、保持期間を管理する", "isCorrect": true },
      { "letter": "C", "text": "テレメトリの収集を避けるためにすべての監視を無効化する", "isCorrect": false },
      { "letter": "D", "text": "既定でモデルに生の全データセットを送信する", "isCorrect": false }
    ],
    "explanation": "機密データを扱う場合、経営層は、AIソリューションが転送中および保存時のデータを暗号化し、ポリシーや規制に沿ってデータ保持を管理することを求めるべきです。Azure OpenAIなどのAzure AIサービスはプラットフォームレベルの暗号化とエンタープライズ級の制御を提供しますが、データの最小化や保持期限、適切なログ管理はソリューション設計側で実装する必要があります。プロンプトを含む平文ログはPIIや機密情報を漏えいさせる恐れがあり、監視の完全な無効化は不正利用の検知能力を失わせ、既定で生データ全体を送ることはデータ最小化の原則に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 285,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "AIロードマップを設計する中で、あなたは事業スポンサーに対し、生成AIが既存の予測分析をどのように補完するかを説明しています。従来の予測モデルと比較して、生成モデルが主に重視する点を理解してもらいたいと考えています。\n空欄を埋めてください:\n従来の予測モデルと比較して、生成AIは______に重点を置いています。",
    "options": [
      { "letter": "A", "text": "既存のバッチパイプラインのインフラコスト削減", "isCorrect": false },
      { "letter": "B", "text": "学習データに似た新しい出力の生成", "isCorrect": true },
      { "letter": "C", "text": "固定されたルールベースの意思決定の実施", "isCorrect": false },
      { "letter": "D", "text": "時間経過に伴う事業指標の予測のみ", "isCorrect": false }
    ],
    "explanation": "従来の予測モデル(識別モデル)は、入力特徴量から目的変数(例えば離反確率)を推定することを目指します。一方、生成AIは学習したデータ分布から新しいサンプル、すなわち学習データに似た新しい文章・画像・コードなどを生成するよう最適化されています。これにより、スコアリングやランキングを超えて、自動的な文書作成や要約、アイデア創出といったシナリオが可能になります。コスト削減は優れたアーキテクチャの副次的な効果に過ぎず、固定ルールの実施はエキスパートシステムやビジネスルールエンジンの領域であり、KPIの時系列予測は生成能力を必要としない予測分析のタスクです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 286,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoのあるマネージャーが次のように述べています。\n「私たちのAI Copilotは社内ネットワークからしかアクセスできないため、ユーザー認証や強力な認可チェックは不要だ。ネットワーク境界だけで十分だ。」\nゼロトラストとAIセキュリティの観点から、この立場は妥当ですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "ゼロトラストは、ネットワークの位置に基づく暗黙の信頼を前提としません。「社内」のAIアプリであっても、ユーザーIDを明示的に検証し、最小権限のアクセスを徹底し、侵害を前提として対策すべきです。認証・認可のないAI Copilotは、機密データの露出や、侵害された端末からのプロンプトインジェクションを許し、個々のユーザーの操作を特定することも難しくします。社内ネットワークを信頼境界として扱う考え方は、現代のゼロトラストの指針に反し、AIアプリケーションのセキュリティを大きく弱めてしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 287,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、採用担当マネージャーが履歴書を要約し面接メモを作成するのを支援する生成AIアシスタントを試験導入しています。数週間後、責任あるAIレビューの結果、特定の大学や地域出身の候補者に対する要約が、同等の資格を持つ場合でも一貫して低い評価になっていることが判明しました。\nHRおよび法務部門のステークホルダーに対して最初に強調すべき課題はどれですか。",
    "options": [
      { "letter": "A", "text": "学習データ不足によるモデルのハルシネーション", "isCorrect": false },
      { "letter": "B", "text": "履歴書アップロード時のデータプライバシー露出", "isCorrect": false },
      { "letter": "C", "text": "履歴書処理におけるトークン長の制限", "isCorrect": false },
      { "letter": "D", "text": "公平性に影響を与える出力のバイアス", "isCorrect": true }
    ],
    "explanation": "特定の集団に対して一貫して低評価な要約が生成されるというパターンは、モデルの挙動におけるバイアスを示しており、採用判断の公平性に直接影響します。これは規制、倫理、組織文化が絡む重要な責任あるAIの課題であり、データセットの見直し、集団ごとの評価、ポリシー上の制約・プロンプト設計・追加のガードレール・代替ワークフローといった緩和策が必要です。ハルシネーションは事実の捏造を指し、プライバシーはデータの漏えいや不正利用を指しますが、ここでは集団間でのトーンの系統的な差が問題であり、トークン制限は履歴書の長さに影響するだけで特定集団への好意的な偏りとは無関係です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 288,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、財務および人事部門が利用するAIアシスタントのプロンプトと応答をログに記録する予定です。セキュリティ担当者は、パスワード、カード番号、人事上の機密情報がログやスクリーンショットを通じて漏えいすることを懸念しています。\nこのシナリオにおいて、アプリケーションセキュリティとデータセキュリティの両方の懸念に最もよく対応する要件はどれですか。",
    "options": [
      { "letter": "A", "text": "サポートが問題を再現できるよう、パスワードを含むプロンプトを許可する", "isCorrect": false },
      { "letter": "B", "text": "開発者がテスト用に会話ログ全体をダウンロードできるようにする", "isCorrect": false },
      { "letter": "C", "text": "プロンプト送信前に機密情報を除去し、ログへのアクセスを制限する", "isCorrect": true },
      { "letter": "D", "text": "検索を簡単にするためログの暗号化を無効化する", "isCorrect": false }
    ],
    "explanation": "セキュアなAIソリューションは、プロンプト送信前のデータ最小化と機密情報の除去(レダクション)を徹底し、ログを機密資産として扱うべきです。つまり、入力をスキャン・前処理して機密情報や高リスクなデータを取り除き、ログを暗号化し、権限を持つ担当者のみがアクセスできるように制限することで、モデルとのやり取りと可観測性のパイプラインの両方を保護します。プロンプトにパスワードなどを含めることを許容すれば露出リスクが高まり、開発者への広範なログアクセスはPIIや機密情報の漏えいにつながり、ログの暗号化を無効化することはデータセキュリティとコンプライアンスを損ないます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 289,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは、保守エンジニア向けのAI駆動「Equipment Assistant」を構築しています。\nシナリオ\n次のことが必要です。\nエンジニアがネームプレート、ラベル、ホワイトボードのメモを撮影し、テキストや重要な視覚情報を自動的に抽出できるようにする\nエンジニアが自然言語クエリとハイブリッド(テキスト+ベクトル)検索を使って保守マニュアル、手順書、インシデントレポートを検索できるようにする\n中央のAIチームに、モデル、ツール、データを組み合わせ、ガバナンス・可観測性・デプロイを管理するための統合ポータルを提供する\n彼らはAzure AI Vision、Azure AI Search、Azure AI Foundryを使用する予定です。\n各サービスのこのソリューションにおける主な役割を最もよく対応付けている選択肢はどれですか。",
    "options": [
      { "letter": "A", "text": "Azure AI Searchを使って写真からテキストを読み取り、Azure AI Visionを使って文書をセマンティック検索用にインデックス化し、Azure AI Foundryはビリングダッシュボードとしてのみ使用する", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Visionでチャットインターフェースをホストし、Azure AI Searchを設定用データベースとして使用し、Azure AI FoundryをVPNおよびネットワーキング層として使用する", "isCorrect": false },
      { "letter": "C", "text": "Azure AI VisionでOCRと画像解析を行い、Azure AI Searchでコンテンツのインデックス化と検索を行い、Azure AI FoundryをCopilotを構築・運用するための統合ワークスペースとして使用する", "isCorrect": true },
      { "letter": "D", "text": "Azure AI VisionでPDFを保存し、Azure AI Searchで言語モデルを学習し、Azure AI Foundryを単なるコストレポート出力ツールとして使用する", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは画像や文書を解析する機能に特化しており、印刷文字や手書き文字を抽出するOCRを含みます。これはラベルやチェックリスト、手書きメモの写真を処理する要件にまさに合致します。Azure AI Searchは構造化・非構造化コンテンツをインデックス化し、自然言語・セマンティック・ベクトル検索をサポートするエンタープライズ検索エンジンであり、手順書やポリシーを検索する要件に合致します。Azure AI Foundryは、AIチームがVisionやSearchなどのモデル・ツールを組み合わせてCopilotを構築し、ガバナンス・監視・デプロイを環境全体で管理するための中心的なワークスペースを提供します。他の選択肢は各サービスの役割を入れ替えたり、本来の機能とは異なる用途(VPN、文書保存、言語モデルの学習、コストレポート専用など)を割り当てており、実際の機能とは一致しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 290,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoは、Microsoft 365 Copilotの候補となる多数のプロセスを特定しました。あなたは、ナレッジワーカーに価値を示す強力な初期の「灯台」シナリオとしてどれが適しているかを問われています。\n最初のCopilotパイロットに最も適したプロセスはどれですか。",
    "options": [
      { "letter": "A", "text": "ネットワークチームでのファイアウォール変更チケットの承認", "isCorrect": false },
      { "letter": "B", "text": "週次クライアントステータスメールの作成", "isCorrect": true },
      { "letter": "C", "text": "構造化された台帳データからの税務計算", "isCorrect": false },
      { "letter": "D", "text": "固定された保守スケジュールに従った数百台のハンドヘルド倉庫スキャナーのファームウェア更新", "isCorrect": false }
    ],
    "explanation": "Copilotは、メール、会議メモ、文書、タスクといった非構造化・半構造化コンテンツに依存し、出力が文章形式になるナレッジワークで真価を発揮します。週次クライアントステータスメールの作成は、知名度が高く繰り返し行われる作業であり、すでにMicrosoft 365内にあるコンテンツに根ざしているため、最初のCopilotパイロットに最適です。ファイアウォール変更の承認はITSMワークフローやポリシー適用に向いており、台帳データからの税務計算は財務システムやアナリティクスの領域、ファームウェア更新はエンドポイント管理の領域であり、いずれもOfficeアプリ内のライティング支援というCopilotの強みとは異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 291,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "FabrikamはAI評議会を設立しようとしています。CIOは「AIを理解しているのは彼らだから」として、シニアデータサイエンティストのみで構成すべきだと提案しています。トランスフォーメーションリーダーとして、戦略・監督・部門横断的な整合を支える適切な構成を定義する必要があります。\n空欄を埋めてください:\n効果を発揮するために、AI評議会は______べきです。",
    "options": [
      { "letter": "A", "text": "すべてのAI判断を単一のシニア技術アーキテクトに委ねる", "isCorrect": false },
      { "letter": "B", "text": "事業、IT、リスク、法務、人事の部門横断的なリーダーを含める", "isCorrect": true },
      { "letter": "C", "text": "メンバーシップを外部ベンダーと実装パートナーのみに委任する", "isCorrect": false },
      { "letter": "D", "text": "四半期ごとに交代するジュニアデータサイエンティストのみに参加を限定する", "isCorrect": false }
    ],
    "explanation": "AI評議会は、価値・技術・リスク・人材の成果を共同で担う部門横断的なリーダーを集結させるべきです。通常は事業部門のリーダー、IT/アーキテクチャ、セキュリティ・リスク、法務・コンプライアンス、人事、そして多くの場合責任あるAIや倫理の機能が含まれます。この組み合わせにより、AI活用に関する判断が影響・実現可能性・コンプライアンス・チェンジマネジメントを総合的に考慮したものになります。単一のアーキテクトに判断を集中させるとキーパーソンリスクが生じ、ベンダーのみでは内部のオーナーシップが確立されず、ジュニアスタッフの交代制では戦略的判断やガバナンスの実効性を担う権限と継続性が失われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 292,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersで、ある人物が次のように主張しています。\n「学習データを暗号化し、ストレージアカウントを厳重に管理していれば、推論エンドポイントやプロンプトのセキュリティについて心配する必要はあまりない。AIパイプラインの残りの部分は自然に守られる。」\nセキュアなAIの観点から、この発言は妥当ですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "セキュアなAIは、保存された学習データだけでなく、AIのライフサイクル全体を対象とする必要があります。推論エンドポイント、プロンプト、ツール連携は、プロンプトインジェクション、データ抜き取り、モデルの悪用、不正なツール呼び出しなど、攻撃者や不注意なユーザーが悪用しやすい箇所です。これらの領域を無視すれば、保存データの暗号化だけではデータ漏えいや侵害されたエージェント、操作された出力といったインシデントを防げません。保存データの暗号化だけで十分だとする考え方は、AIワークロードの動的でインタラクティブな性質やリアルタイムの攻撃への露出を見落としています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 293,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamの経営陣は、新しい生成AI「Copilot」が常に同じプロンプトに対して同じ回答を返すことを期待し、決定論的なルールエンジンのように振る舞うと想定しています。しかし実際には、モデルは同じ入力に対してわずかに異なる回答を返すことがあり、品質はコンテキストや温度(temperature)設定によって変動します。\n空欄を埋めてください:\nこの挙動は、ビジネスクリティカルなワークフローに生成AIを展開する際の重要な______の課題を示しています。",
    "options": [
      { "letter": "A", "text": "信頼性と一貫性", "isCorrect": true },
      { "letter": "B", "text": "ライセンスコンプライアンス", "isCorrect": false },
      { "letter": "C", "text": "レイテンシとスループット", "isCorrect": false },
      { "letter": "D", "text": "オンプレミス統合", "isCorrect": false }
    ],
    "explanation": "生成モデルは一般に確率的で非決定論的であるため、同じプロンプトを繰り返し送っても出力が異なる場合があります。これは信頼性と一貫性に関する期待値に直結する課題であり、どこでばらつきを許容できるか(創造的な発想など)、どこでガードレールや評価、より決定論的なパターン(温度の低下、より厳密なグラウンディング、ハイブリッドワークフローなど)が必要かを判断する必要があります。ライセンスコンプライアンスやレイテンシ・スループット、オンプレミス統合はこのシナリオで説明されている出力のばらつきとは関係ありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 294,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamは、Microsoft 365 CopilotがSharePointやExchangeだけでなく、ServiceNowのような外部の業務システムやオンプレミスのファイル共有についても推論できるようにしたいと考えています。あなたは、これにはこうした外部コンテンツをMicrosoft Graphに取り込み、Microsoft SearchやCopilotの体験で表示できるようにする必要があると説明します。\n空欄を埋めてください:\n外部の業務システムのコンテンツをMicrosoft Graphに取り込み、CopilotやMicrosoft 365の体験で表示できるようにするために、Fabrikamは______を使用すべきです。",
    "options": [
      { "letter": "A", "text": "Microsoft Graph SDK", "isCorrect": false },
      { "letter": "B", "text": "Entra Verified ID", "isCorrect": false },
      { "letter": "C", "text": "Azure Data Factory", "isCorrect": false },
      { "letter": "D", "text": "Copilotコネクタ", "isCorrect": true }
    ],
    "explanation": "Copilotコネクタ(旧称Microsoft Graphコネクタ)は、外部データソースをMicrosoft Graphにインデックス化し、そのコンテンツをMicrosoft Searchで検索可能にし、Copilotが利用できるようにするために設計されています。これにより、CRM、ITSM、イントラネットCMSなどの業務システムにまでCopilotの範囲を拡張しつつ、セキュリティと権限を尊重できます。Microsoft Graph SDKはコードからGraph APIを呼び出すことを簡素化するものであり、それ自体で外部コンテンツをインデックスに取り込むわけではありません。Entra Verified IDは検証可能な資格情報とID管理に特化しており、Azure Data FactoryはETL/ELTのためのデータ移動・変換サービスですが、どちらもGraph接続コンテンツとしてMicrosoft Searchに自動的に表示させるものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 295,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contosoは、カスタマーサポートの文字起こしと社内ナレッジ記事を処理する生成AIソリューションを試験導入しています。パイロットを承認する前に、データ保護責任者はデータとプライバシーへの影響を理解するために何を明確にすべきかを尋ねています。\nこの懸念に最もよく対応する行動はどれですか。",
    "options": [
      { "letter": "A", "text": "すべてのプロンプトと出力は一時的で保存されないと仮定する", "isCorrect": false },
      { "letter": "B", "text": "プロンプトと出力がどのように保存・利用・保持されるかを明確にする", "isCorrect": true },
      { "letter": "C", "text": "どのモデルが最も高いベンチマークスコアを持つかだけに注目する", "isCorrect": false },
      { "letter": "D", "text": "完全な展開後までデータ評価を延期する", "isCorrect": false }
    ],
    "explanation": "プライバシーとデータへの影響を理解するためには、プロンプトと応答がどこで処理・保存されるか、どの程度の期間保持されるか、サービス改善やモデル学習に利用されるか、削除や監査のためにどのような管理が存在するかを正確に把握する必要があります。これは規制上の義務、顧客の期待、契約上のリスクを評価する上で不可欠です。すべてが一時的だと仮定するのは危険であり、多くのエンタープライズAIサービスは運用・安全性・コンプライアンスのためにログを保持します。モデルのベンチマークは品質に関するものであり、データの取り扱いには言及しません。展開後までデータ評価を延期することは、管理されていない法的・プライバシー上のリスクを組織にもたらし、責任あるAIの実践を損ないます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 296,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksのセールスオペレーションチームは「Pipeline Intelligence Copilot」を設計しています。\n要件\nR1: CRMのメモ、セールスプレイブック、外部の市場ニュースを組み合わせた要約ブリーフィングを生成し、営業VPがQBR資料にそのまま貼り付けられる文章にする\nR2: 添付されたExcelファイル(パイプライン、勝敗分析、予測精度)について、地域ごとの要因や傾向をグラフや比較を使って探索する\nR3: ツールを自分で設定しなくても、営業担当者がどのエージェントを選べばよいかが分かる簡単なガイダンスを提供する\n提案されたソリューション\nパイプライン関連のブリーフィングが社内コンテンツとWebの情報を組み合わせた構造化された文章として必要な場合はResearcherを使うようユーザーに伝える\nパイプライン、勝敗分析、予測データセットをアップロードして「何が変化を引き起こしているのか」を尋ねたい場合はAnalystを使うようユーザーに伝える\n「Researcher=リサーチの文章、Analyst=データの深掘り」という簡単な「チートシート」を提供する\nこの提案されたソリューションは要件を満たしていますか。",
    "options": [
      { "letter": "A", "text": "はい", "isCorrect": true },
      { "letter": "B", "text": "いいえ", "isCorrect": false }
    ],
    "explanation": "R1はまさにResearcherが適したシナリオです。CRMのコンテンツ、社内プレイブック、外部ニュースを統合し、VPが再利用できる構造化された要約を作る必要があります。R2はAnalystが得意とする領域であり、添付されたExcelファイル、要因や傾向に関する質問、地域や期間をまたいだグラフや比較が求められます。R3は、営業担当者が設定を触らずに適切なエージェントを選べる「どのエージェントをいつ使うか」というシンプルなガイダンスによって満たされています。各要件はResearcher(複数ソースを横断するリサーチの文章化)とAnalyst(データセットに基づく分析)それぞれの強みに正確に対応しており、使い方のガイダンスも明快で適切です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 297,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contosoは、週ごとに変化しうるいくつかの小規模なワークロードで、Azure AIの試験的な導入を開始しています。利用量は不確実であり、チームが実験を行うたびに時折急増し、その後再び低下すると見込まれています。\nサブスクリプションモデルの観点から、この初期の変動しやすい段階に最も適しているのはどれですか。",
    "options": [
      { "letter": "A", "text": "実際の利用量に関わらず、12か月間固定の月額キャパシティにコミットする", "isCorrect": false },
      { "letter": "B", "text": "長期的なコミットメントなしで、トランザクションまたはトークンごとに支払う", "isCorrect": true },
      { "letter": "C", "text": "Azure Marketplace経由でサードパーティのSaaS AIツールのみを購入する", "isCorrect": false },
      { "letter": "D", "text": "すべてのAIワークロード向けに複数年のリザーブドVMを購入する", "isCorrect": false }
    ],
    "explanation": "従量課金(Pay-as-you-go)は、変動的または予測しづらい利用パターンに適しており、呼び出し・トランザクション・トークン単位でAzure AIリソースの利用分だけを支払い、長期的なコミットメントを必要としません。初期の実験段階では、これにより学びながらワークロードを拡大・転換・停止する柔軟性が得られ、月額最低料金に縛られずに済みます。固定月額キャパシティへのコミットは利用量が安定して予測可能な場合に適しており、MarketplaceのSaaSツールはAzure AIサービス自体の利用とは別の話であり、リザーブドVMはインフラ容量と長期コミットメントに関するものであり、スパイクのある実験的な利用パターンには合いません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 298,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、Azure SynapseとMicrosoft Fabricを使用して、何年分にも及ぶメール・カレンダー・コラボレーションデータに対する高度な分析と機械学習を構築したいと考えています。あなたは、標準のMicrosoft Graph APIはトランザクション的なアクセス(例:「今日のカレンダーイベントを取得する」)に最適化されており、彼らの大規模分析要件にはより適した別の機能があると説明します。\nTailwindの大規模データ分析シナリオに最も適した機能はどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365データをAzureにストリーミングして分析する", "isCorrect": true },
      { "letter": "B", "text": "パスワードレス認証によるユーザーサインインの保護", "isCorrect": false },
      { "letter": "C", "text": "業務用Webアプリをマネージドサービス環境でホストする", "isCorrect": false },
      { "letter": "D", "text": "TeamsメッセージへのDLP(データ損失防止)の適用", "isCorrect": false }
    ],
    "explanation": "これはMicrosoft Graph Data Connectを指しており、選択されたMicrosoft 365データセットを大規模にAzureのデータストアに移行し、分析や機械学習に利用するためのものです。1件ずつのGraph API呼び出しでは対応できないような、大規模かつ履歴的なデータをレイクやウェアハウスに格納し、モデル・ダッシュボード・高度なインサイトを構築する際にはData Connectを使用します。パスワードレスサインインはID・アクセス管理に関するものであり、Webアプリのホスティングはアプリケーションプラットフォームの関心事であり、TeamsへのDLP適用はコンプライアンス・保護機能であり、いずれもMicrosoft 365データを分析プラットフォームに移行するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 299,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoでは、営業部門のリーダーが生成AI「ディールコーチ」を展開しようとしており、意思決定を速めるために、明示的なレビューステップや不正確さの可能性に関する注意喚起を加えずに、営業担当者がその推奨事項を標準的に信頼すべきだと主張しています。\n空欄を埋めてください:\nAIトランスフォーメーションとガバナンスの観点から、これは重大な______リスクを生み出します。",
    "options": [
      { "letter": "A", "text": "知的財産(IP)所有権への配慮不足", "isCorrect": false },
      { "letter": "B", "text": "AI出力への過度な依存", "isCorrect": true },
      { "letter": "C", "text": "GPU容量の不足", "isCorrect": false },
      { "letter": "D", "text": "基盤モデルのアンダーフィッティング", "isCorrect": false }
    ],
    "explanation": "ユーザーがAIの出力を標準的に、かつ明確な開示やレビューステップなしに信頼するよう促されると、過度な依存のリスクが生じます。人は批判的な評価をやめ、捏造された情報、古い情報、バイアスのかかった推奨事項をそのまま受け入れてしまう可能性があります。これを管理するには、UXパターン(免責事項、信頼度の表示)、研修、そしてAIを絶対的な権威ではなく意思決定を支援するツールとして適切に利用するよう人の責任を強化するポリシーが必要です。IPの所有権は生成されたコンテンツに関わる別の懸念であり、GPU容量は容量・コストの問題であり、アンダーフィッティングはモデルの性能に関する問題であって、いずれも人がモデルをどのように利用するかという本質的な問題とは異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 300,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoは、Microsoft Graphを呼び出す複数のCopilot拡張機能やカスタムアプリを構築しています。セキュリティチームは、各アプリが実際に必要な最小限のMicrosoft 365データにのみアクセスすべきであり、アプリごとに異なるスコープを持つべきだと主張しています。\nこの最小権限の要件を最も直接的にサポートするMicrosoft Graph関連の機能はどれですか。",
    "options": [
      { "letter": "A", "text": "すべてのAzureディスクを既定で暗号化する", "isCorrect": false },
      { "letter": "B", "text": "Azure VMへのプライベートネットワーク接続を提供する", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365データへの詳細なアプリ権限", "isCorrect": true },
      { "letter": "D", "text": "既存のテナント全体の管理者ロールをローカルロールのみに置き換える", "isCorrect": false }
    ],
    "explanation": "Microsoft Graphは、委任権限とアプリケーション権限の両方を持つきめ細かな権限スコープを提供し、「ユーザーのカレンダーを読む」や「サイト内のすべてのファイルを読む」のように、アプリがどのリソースを読み書きできるかを正確に制御できます。これにより、最小権限、職務分離、データ最小化に準拠したCopilotプラグインやカスタムアプリを設計できます。ディスクの暗号化は良いセキュリティの基盤ですが、どのアプリがどのMicrosoft 365オブジェクトにアクセスできるかを制御するものではなく、プライベートネットワーク接続は露出面を減らすものの、Graphの権限付与は権限とコンセントによって決まるものであり、管理者ロールの設計はテナントガバナンスの領域でGraphのきめ細かなAPI権限モデルを代替するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 301,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Tradersで、あるプロジェクトマネージャーが次のように述べています。\n「導入チームは、すべてのAIソリューションが構築・展開された後にのみ関与し、最後に短期間の研修キャンペーンを行えばよい。」\nあなたはAI導入の運用モデルを定義しており、これに回答する必要があります。\nAI導入のベストプラクティスの観点から、この発言は正しいですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "導入チームは最後ではなく、最初から関与するべきです。彼らは使用事例の選定、パイロット設計、コミュニケーション、成功基準の策定を支え、実際のペルソナ・シナリオ・変革への影響を踏まえてソリューションが構築されるようにします。最後の段階で研修担当として呼ばれるだけでは、採用率の低さ、期待のずれ、フィードバックループの機能不全が生じがちです。導入チームを「後工程の研修担当」として扱う考え方は、展開の共同設計、推進者の特定、展開計画の策定、経営層のメッセージ整合といった、初期段階から担うべき役割を無視しています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 302,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoの経営企画広報チームは、週次の経営陣向けブリーフィングを作成するために、毎週何時間もかけてメール、Teamsチャット、会議メモを調べています。彼らは、既存のアクセス権限を尊重しながら、こうしたコンテンツから要約や論点を作成できる、既に使い慣れたツール内のAIアシスタントを求めています。\nこのシナリオに最も適したMicrosoft AI製品はどれですか。",
    "options": [
      { "letter": "A", "text": "OutlookとTeamsのMicrosoft 365 Copilot", "isCorrect": true },
      { "letter": "B", "text": "別のポータルからアクセスするカスタムAzure OpenAIアプリ", "isCorrect": false },
      { "letter": "C", "text": "セールスパイプラインのレビュー用Dynamics 365 Copilot for Sales", "isCorrect": false },
      { "letter": "D", "text": "外部Webサイト上のCopilot Studioボット", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、Outlook、Teams、Word、PowerPointといったMicrosoft 365アプリ内でコンテキストに沿って機能するように設計されており、ユーザーが既にアクセス権を持つメール・チャット・カレンダー項目などのMicrosoft Graphデータに基づいています。主にこれらのツール内で行われる経営企画広報のプロセスにおいては、Microsoft 365 Copilotに業務をマッピングすることで、既存のセキュリティと権限を利用しながら、作業している場所で直接要約を作成できます。カスタムAzure OpenAIアプリは別のポータルを追加し同じデータに到達するためのカスタム統合が多く必要になり、Dynamics 365 Copilot for SalesはCRMと営業シナリオに特化しており、Copilot Studioボットはタスク指向の外部向けエージェントに適しており、内部向けの深いコンテキスト要約には向いていません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 303,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamの財務チームは、PDFや画像形式で数百件のサプライヤー請求書を受け取っています。現在、担当者は請求書番号、日付、合計額などの項目を手動でERPに入力し、各請求書を承認フローに回しています。経営層は、Power Automateに統合され、請求書の詳細を自動抽出して承認フローを開始できる、ローコードのAIソリューションを求めています。\n空欄を埋めてください:\nビジネスプロセスの観点から、このシナリオに最も適しているのは______です。",
    "options": [
      { "letter": "A", "text": "開発者が管理するカスタムAzure OpenAI抽出モデル", "isCorrect": false },
      { "letter": "B", "text": "Power PlatformのAI Builderによる請求書処理", "isCorrect": true },
      { "letter": "C", "text": "レポート作成用のExcelのMicrosoft 365 Copilot", "isCorrect": false },
      { "letter": "D", "text": "営業予測用のDynamics 365 Copilot for Sales", "isCorrect": false }
    ],
    "explanation": "AI Builderは、請求書から一般的な項目を抽出し、Power AutomateやPower Appsに直接組み込める事前構築済みの請求書処理モデルを提供します。これは、市民開発者や業務部門がカスタムモデルを構築・運用することなくデータ取り込みや承認フローを自動化したいという財務の請求書処理プロセスに適しており、「スキャン→抽出→振り分け」というパターンをローコードツールで実現できます。カスタムAzure OpenAIモデルはテキストを抽出できますが、AI Builderに既に存在する事前構築済みモデルがある場合には過剰な工数・ガバナンス・MLOpsが必要になり、ExcelのCopilotは分析や「What-if」シナリオに向いており、Dynamics 365 Copilot for SalesはCRMの営業ワークフロー向けであり、請求書の取り込みや財務承認には対応しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 304,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、社内ヘルプデスク向けに次のことができる対話型エージェントを求めています。\nHRおよびITポリシーに関する「どうすればいいか」という質問に回答する\nパスワードのリセット、チケットの作成、資産情報の照会といったアクションを実行する\nTeamsや将来的には公開Webサイトにも展開できるようにする\n複数のバックエンドシステムを連携させ、対話に生成AIを使用する、設計されたエージェントを望んでいます。\nこのシナリオに最も戦略的に適したMicrosoft AI製品はどれですか。",
    "options": [
      { "letter": "A", "text": "WordのMicrosoft 365 Copilot", "isCorrect": false },
      { "letter": "B", "text": "Azure Machine Learning デザイナーパイプライン", "isCorrect": false },
      { "letter": "C", "text": "エージェント向けのMicrosoft Copilot Studio", "isCorrect": true },
      { "letter": "D", "text": "Dynamics 365 Customer Serviceワークスペース", "isCorrect": false }
    ],
    "explanation": "Microsoft Copilot Studioは、生成AI、スクリプト化された対話フロー、コネクタ、アクションを組み合わせたタスク指向エージェントを構築するためのMicrosoftのAIエージェントプラットフォームです。ポリシーに関する質問に答え、APIやフローを呼び出してアクションを実行し、Teams・Web・その他のチャネルに展開するというまさにこのようなシナリオに適しています。ヘルプデスクプロセスをCopilot Studioにマッピングすることで、対話フローの設計、HR/ITシステムとの連携、ライフサイクルと分析の集中管理が可能になります。WordのCopilotは文書の作成・編集に特化し、Azure MLデザイナーはMLパイプラインの構築向けであり対話エージェントの構築には向かず、Dynamics 365 Customer Serviceワークスペースは優れたエージェントデスクですが、それ自体がTailwindが求める生成エージェント構築プラットフォームではなく、むしろCopilot Studioエージェントが呼び出す対象システムになり得ます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 305,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ContosoのCFOは、既に一般的なサイバーセキュリティに多額の投資をしているのに、なぜ「セキュアなAI」に特化した取り組みが必要なのかを問うています。AIトランスフォーメーションリーダーとして、AIがリスクの構図をどのように変えるかを説明する必要があります。\nセキュアなAIが戦略的に重要である理由を最もよく説明している主張はどれですか。",
    "options": [
      { "letter": "A", "text": "主にAIワークロードのインフラコストを削減するために存在する", "isCorrect": false },
      { "letter": "B", "text": "AIが実験的なものに過ぎず重要ではないことを規制当局に示す", "isCorrect": false },
      { "letter": "C", "text": "データを保護し、AIに特有のセキュリティリスクや悪用を抑制する", "isCorrect": true },
      { "letter": "D", "text": "従来のサイバーセキュリティチームをAIで置き換え、その必要性をなくす", "isCorrect": false }
    ],
    "explanation": "セキュアなAIは、プロンプトを通じたデータ漏えい、モデルの盗用、敵対的入力、自律的なエージェントの悪用といった新しく進化する脅威から、データ・モデル・AIパイプラインを保護することに重点を置いています。AIシステムはしばしば機密性の高い業務データや意思決定フローの上に直接位置するため、これを保護することは、組織のAI戦略全体における機密性・完全性・可用性、そして最終的には信頼を維持する上で中心的な役割を果たします。コスト最適化は優れたアーキテクチャの副次的効果であり、AIを「単なる実験」として扱うことはそれが中核業務に組み込まれた際の影響を過小評価しており、セキュアなAIは従来のサイバーセキュリティを置き換えるのではなく、それをAI特有の資産や攻撃対象領域に拡張するものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 306,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoのプロダクトイノベーションチームは、営業エンジニアを支援するカスタムのWeb・モバイルアプリを構築したいと考えています。\n製品カタログからカスタマイズされたソリューション設計を生成する\n大規模な社内ナレッジベースに対して深い技術的質問を行えるようにする\nデータレジデンシー、ログ記録、既存のDevOpsパイプラインとの統合を厳格に適用する\n彼らは、Microsoft 365のUI内だけでなく、数千人の社内ユーザーに向けたオーダーメイドのアプリとしてこれを展開する予定です。\n空欄を埋めてください:\nこのシナリオは、______を活用したカスタムアプリの構築に最も適しています。",
    "options": [
      { "letter": "A", "text": "PowerPointのMicrosoft 365 Copilot", "isCorrect": false },
      { "letter": "B", "text": "キャンバスアプリのPower Apps Copilot", "isCorrect": false },
      { "letter": "C", "text": "Power Automateプロセスマイニングのコパイロット", "isCorrect": false },
      { "letter": "D", "text": "Azure AIサービスのAzure OpenAI", "isCorrect": true }
    ],
    "explanation": "Azure AIサービスのAzure OpenAIを使えば、Contosoは生成AIをカスタムアプリケーションに直接組み込み、アーキテクチャ、DevOps、ログ、データレジデンシー、他のAzureサービスとの統合を完全に制御できます。独自のフロントエンド・バックエンドを持つオーダーメイドのソリューション設計アプリにおいて、「カスタムアプリ+Azure OpenAI」というアプローチは、強力な基盤モデルを活用しながら必要な柔軟性とガバナンスを提供します。PowerPointのCopilotはスライド作成とストーリーテリングに特化し、Power Apps Copilotはローコードアプリの構築を加速しますがこのシナリオはWebとモバイルクライアント全体でのより深いエンジニアリング制御とスケールを重視しており、Power Automateプロセスマイニングのコパイロットはプロセス分析と自動化の推奨に特化しているため、いずれもカスタム製品アプリにおける対話的なソリューション設計や技術的なQ&Aには適していません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 307,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、在庫計画を改善するために、各店舗の翌月の日次注文数を予測したいと考えています。履歴データには日付、店舗ID、プロモーション、天候、実際の日次注文数が含まれています。経営層は明示的に数値による予測を望んでおり、ラベルではありません。\n空欄を埋めてください:\nモデリングの観点から、この問題は______を使用して対応するのが最適です。",
    "options": [
      { "letter": "A", "text": "製品を需要が高いか低いかでラベル付けする分類モデル", "isCorrect": false },
      { "letter": "B", "text": "類似した店舗をプロファイルごとにグループ化するクラスタリングモデル", "isCorrect": false },
      { "letter": "C", "text": "顧客にバンドルを提案するレコメンデーションモデル", "isCorrect": false },
      { "letter": "D", "text": "日次需要を予測する回帰または時系列予測モデル", "isCorrect": true }
    ],
    "explanation": "この業務が求めているのは数値による予測(日次の注文数)であり、これは回帰や時系列予測に対応します。モデルは過去の特徴量と実際の注文数から学習し、将来の値を予測し、それがサプライチェーンや人員配置の意思決定に反映されます。これは、目的変数がカテゴリではなく連続値である典型的な予測分析のシナリオです。分類は需要を「高い」「低い」のようにカテゴリ化できますが、要件は明示的な数値予測です。クラスタリングは類似した店舗をグループ化できても、店舗単位の日次需要予測を直接提供しません。レコメンデーションシステムは顧客に提示する製品を選ぶものであり、店舗レベルの需要予測という課題を解決するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 308,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ContosoのCFOは、AIポートフォリオの提案を審査しています。事業計画は、AIライセンスとモデル利用の価格にほぼ全面的に焦点を当て、統合、データ、チェンジマネジメントのコストにはほとんど触れていません。承認前にコスト分析をどのように改善すべきかを問われています。\nAIのコストへの影響について成熟した見方を最もよく反映している行動はどれですか。",
    "options": [
      { "letter": "A", "text": "それらが主要なAIコストであるため、ライセンスとトークンの価格のみを評価する", "isCorrect": false },
      { "letter": "B", "text": "AIが自動的にコストを削減すると仮定し、詳細な分析を省略する", "isCorrect": false },
      { "letter": "C", "text": "クラウド、データ、導入を含むAIの総所有コスト(TCO)を見積もり、追跡する", "isCorrect": true },
      { "letter": "D", "text": "新たなコスト項目を避けるためにすべてのAIプロジェクトを中止する", "isCorrect": false }
    ],
    "explanation": "AIのコストへの影響を現実的に把握するには、モデル利用(トークン、容量)、それを支えるクラウドサービス(ストレージ、ネットワーキング、検索、統合)、データ準備とガバナンス、セキュリティとコンプライアンスツール、研修とチェンジマネジメントのコストなど、総所有コスト(TCO)を見積もり、追跡する必要があります。これは、財務や経営層がAI投資を他の取り組みと比較し、時間とともに利用パターンを調整するために必要な分析レベルです。ライセンスとトークン価格のみに焦点を当てると、しばしば長期的な支出の大部分を占めるインフラ・データ・人材のコストを無視することになります。コスト削減が「自動的に」起こると仮定するのはリスクが高く、多くのAIプロジェクトは初期段階でコストが増加し、利益は導入状況やプロセスの再設計に依存します。全面的な禁止はコストと価値の両方を失わせ、経営層の目標はAIを完全に避けることではなく、コストと利益を最適化することです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 309,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoのあるシニアマネージャーが次のように主張しています。\n「AI評議会は、技術的な品質を保証するために、すべてのAIプロジェクトでモデル選定、プロンプト調整、コードレビューを担うべきだ。」\nあなたは評議会の憲章を定義しており、これに回答する必要があります。\nこれはAI評議会の適切な主な役割ですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "AI評議会の主な役割は、すべてのプロジェクトで実務的なモデル作業やコード作業を行うことではなく、ガバナンスと戦略的な監督です。評議会は原則、リスク許容度、承認プロセスを定義し、どの使用事例に追加のレビューが必要かを決定すべきです。モデル選定やプロンプト調整といった日々の技術的作業は、評議会が設定したガードラインの中で動くデリバリーチームやAI Center of Excellenceの役割です。評議会がすべてのプロジェクトで詳細な技術作業を行おうとすると、ボトルネックとなり、責任の所在が不明確になり、イノベーションを導くのではなく遅らせてしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 310,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoのトランスフォーメーションオフィスは、受注から現金化までのボトルネックを理解したいと考えています。彼らはPower Automateのプロセスマイニングを使用しており、次のような自然言語での質問をしたいと考えています。\n「最も手戻りが多いのはどこか」\n「待ち時間が最も長いステップはどれか」\n「最初に自動化すべきものは何か」\nこのプロセス分析のユースケースに最も合致するCopilotの機能はどれですか。",
    "options": [
      { "letter": "A", "text": "WordのMicrosoft 365 Copilot", "isCorrect": false },
      { "letter": "B", "text": "PowerPointのMicrosoft 365 Copilot", "isCorrect": false },
      { "letter": "C", "text": "プロセスマイニングのCopilot", "isCorrect": true },
      { "letter": "D", "text": "いかなるプロセスデータにも接続されていないTeams内のカスタムチャットボット", "isCorrect": false }
    ],
    "explanation": "プロセスマイニングのCopilotは、プロセス分析データの上に位置し、ユーザーが自然言語を使ってフローやボトルネック、自動化の機会を探索し、推奨事項を得られるように設計されています。これは、Power Automateで既に発見されたプロセスのコンテキストにおいて、「手戻りはどこで起きているか」といった質問に直接対応します。WordのCopilotは文書作成に特化し、PowerPointのCopilotはスライド作成・改善を支援するものであり、プロセスマイニングモデルを問い合わせるものではなく、プロセスデータに接続されていない汎用的なTeamsチャットボットは、フロー、所要時間、自動化の優先度に関する詳細な質問に確実に答えることはできません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 311,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは60以上のプロセスを「Copilot候補」として挙げています。COOは、AIトランスフォーメーションロードマップの一部として最初に取り組むべきプロセスをどのように優先順位付けすべきかを尋ねています。\nCopilotに対応させるプロセスを優先順位付けする最良の指針はどれですか。",
    "options": [
      { "letter": "A", "text": "明確な所有者がいる、高価値でデジタル化が進んだナレッジワークに重点を置く", "isCorrect": true },
      { "letter": "B", "text": "物理的な署名に依存する、手作業・紙ベースのワークフローから始める", "isCorrect": false },
      { "letter": "C", "text": "ガバナンスモデルを定義する前に、最も規制の厳しいワークフローを優先する", "isCorrect": false },
      { "letter": "D", "text": "すべてのプロセスを同等の候補として扱い、一度にすべてでCopilotを有効化する", "isCorrect": false }
    ],
    "explanation": "明確なオーナーシップを持つ、高価値でデジタル化が進んだナレッジワークは、初期のCopilotユースケースに理想的です。Copilotが活用できる十分なデジタルコンテンツがあり、プロセスの成果が事業にとって重要であり、変革を推進できる担当者が明確だからです。これは「灯台」アプローチを支えます。まず価値を証明し、ガバナンスを整え、その後より複雑な領域へと拡大していくのです。紙ベースのプロセスはCopilotが意味のある価値を提供する前に、デジタル化や基本的な自動化が必要になることが多く、ガバナンスを定義する前に最も規制の厳しいワークフローから始めることはリスクが高く、すべてのプロセスを平等に扱うことは価値と準備状況に基づく優先順位付けの必要性に反し、通常は効果を薄めてしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 312,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contosoは、AI評議会とAI Center of Excellenceを設立しました。あなたは今、Copilotやその他のAIソリューションのための導入チームを提案しています。一部の経営層は、これが業務の重複を招くのではないかと懸念しています。\n導入チームの主な目的を最もよく表している記述はどれですか。",
    "options": [
      { "letter": "A", "text": "AIワークロードおよびアーキテクチャ変更に関するすべての技術設計を承認する", "isCorrect": false },
      { "letter": "B", "text": "AI活動のためのチェンジマネジメント、コミュニケーション、スキル育成を推進する", "isCorrect": true },
      { "letter": "C", "text": "企業全体のデータガバナンスポリシーとリスク評価をすべて所有する", "isCorrect": false },
      { "letter": "D", "text": "ITヘルプデスクを運営し、AI関連のインシデントをすべて解決する", "isCorrect": false }
    ],
    "explanation": "導入チームの中核的な使命は、AI戦略を日々の行動変化へと転換することです。彼らはコミュニケーション、研修、推進者(チャンピオン)、フィードバックループ、成功事例の共有を調整し、AIを人々の働き方の一部にしていきます。AI評議会やCoEと現場ユーザーとの橋渡しとなり、優先された使用事例が実際に導入され、拡大していくようにします。技術設計の承認はアーキテクチャボードやAI Center of Excellenceの役割であり、企業全体のデータガバナンスは通常データガバナンスやリスク機能が主導し、導入チームはそれらに整合させる立場にありますが所有はしません。ヘルプデスクの運営は運用・サポートの役割であり、導入チームはイネーブルメントコンテンツを定義することはあってもインシデント対応は行いません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 313,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamは「どこでもCopilotを使う」ことを望んでいますが、プロセス分析をまだ行っていません。AIトランスフォーメーションリーダーとして、あなたはモデルやコネクタといった技術的な判断の前に、業務プロセスのマッピングを行う必要があると説明します。\n空欄を埋めてください:\n業務プロセスをCopilotのユースケースにマッピングする際、最初に優先すべきことは______です。",
    "options": [
      { "letter": "A", "text": "制限を設けずにすべてのユーザーに対してCopilotを有効化する", "isCorrect": false },
      { "letter": "B", "text": "事業責任者と話す前に、すべてのチーム向けのプロンプトを設計する", "isCorrect": false },
      { "letter": "C", "text": "利用可能な最も強力な言語モデルのSKUを選定する", "isCorrect": false },
      { "letter": "D", "text": "プロセス、関係者、成果物、課題点をマッピングする", "isCorrect": true }
    ],
    "explanation": "Copilotが適しているかどうかを判断する前に、現在どのように業務が行われているか、つまり誰が何をしているか、どのような入力・出力が関わっているか、遅延や手戻りがどこで発生しているか、どのような成果が重要かを理解する必要があります。このマッピングによって、「週次の経営報告」や「顧客向け提案書の作成」といった具体的なシナリオを定義し、Copilotで支援できる部分と、その効果を測定する方法を明らかにできます。全ユーザーに無制限でCopilotを有効化すると、焦点のない試行錯誤に陥り価値の説明が弱くなります。プロンプト設計は実際のワークフローやユーザージャーニーに基づいて行うべきであり、真空状態で作るものではありません。モデルSKUの選定はより後段の技術的判断であり、Microsoft 365 Copilotでは選択肢として公開されていない場合もあります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 314,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contosoの導入チームは、初年度の成功指標を定義しています。複数の指標案が提示されています。\n導入チームの使命に最も合致する指標はどれですか。",
    "options": [
      { "letter": "A", "text": "本番環境に展開されたAIモデルの総数", "isCorrect": false },
      { "letter": "B", "text": "AIプラットフォームに毎月取り込まれるデータ量", "isCorrect": false },
      { "letter": "C", "text": "対象グループ全体でのアクティブな利用状況とシナリオの採用度", "isCorrect": true },
      { "letter": "D", "text": "ステアリング委員会が四半期ごとに開催する会議の回数", "isCorrect": false }
    ],
    "explanation": "導入チームは行動変化と価値実現に対して責任を負うため、人々がターゲットとなるシナリオや役割の中で実際にAIを使用しているかどうかを主な視点とすべきです。つまり、役割別の利用状況、ユースケースの浸透度、満足度、質的な成功事例といった採用状況やエンゲージメントを追跡することを意味します。単なる技術的な展開指標ではありません。本番環境のモデル数を数えることは技術・プラットフォーム指標にすぎず業務上の採用を保証せず、データ量はプラットフォーム利用を反映しますが日々の業務にAIが適切に組み込まれているかを示しません。会議の回数は純粋な活動指標であり、実際の採用やインパクトについて何も示しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 315,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "正誤判定\n記述\nAnalystは、CopilotにWebと自分の文書を横断する複数ステップのリサーチを行わせ、長文の文章によるレポートを作成させたい場合に優先されるエージェントであり、Researcherは主に添付されたデータセットに対する単発の簡単な質問を目的としている。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "この記述は両エージェントの意図された役割を取り違えています。Researcherは、Webと業務コンテンツを組み合わせた複数ステップのリサーチを行い、構造化された、しばしば引用付きの長文の出力を生成するために設計されたエージェントです。Analystは、添付されたデータセットを扱い、グラフを生成し、パターンを探索し、データが示すことを説明することに特化したエージェントです。これを正しいとすると、Analystを長文リサーチに、Researcherをファイルへの単発クエリに使うという誤ったメンタルモデルが定着し、各エージェントが実際に設計・最適化されている方向と逆に使うことになり、ユーザーを混乱させ成果を悪化させます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 316,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Fabrikamは、機密性の高い財務・人事データに関する質問に回答できる社内AIアシスタントを構築しています。CISOは、認証済みのユーザーであればアプリ内のすべてのコンテンツを見られてしまう状況を避けたいと考えています。\n空欄を埋めてください:\nセキュリティの観点から、このAIソリューションは______べきです。",
    "options": [
      { "letter": "A", "text": "ユーザーIDの代わりにネットワークの位置に依存する", "isCorrect": false },
      { "letter": "B", "text": "強力なID管理、最小権限、暗号化を使用する", "isCorrect": true },
      { "letter": "C", "text": "機密データの取得を避けるためにすべてのログ記録を無効化する", "isCorrect": false },
      { "letter": "D", "text": "提供を迅速化するために広範な管理者ロールを付与する", "isCorrect": false }
    ],
    "explanation": "AIソリューションで機密データを保護するには、強力なIDおよびアクセス管理、最小権限の認可、転送中および保存時の暗号化が必要です。AIアシスタントは既存のアクセス制御(ロールベースアクセスやグループなど)を尊重し、検索と生成が各ユーザーに許可された範囲に制約されるようにしつつ、インフラが侵害された場合に備えてプラットフォームレベルの暗号化でデータを保護すべきです。「社内ネットワーク=信頼できる」という考え方は現代のゼロトラストの実践に反し、アカウントやデバイスが侵害された場合の横移動を容易にします。ログ記録を完全に無効化すると不正利用や侵害の検知が難しくなるため、ログは最小化・保護・アクセス制限すべきであり、削除すべきではありません。過度に広範な管理者ロールは影響範囲を拡大させ、最小権限を損ない、操作の責任追跡や職務分離を難しくします。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 317,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Tradersでは、一部の従業員が「会社のPCで使っているから安全なはずだ」という理由で、顧客のPIIや契約文書を一般消費者向けの公開AIチャットサイトに貼り付け始めています。AI導入チームは、これがプライバシーおよびデータ保護の観点から許容されるかどうかを問われています。\n記述:\n「会社のデバイスからアクセスしている限り、顧客のPIIのために一般消費者向けの公開AIチャットサイトを使用することは許容される。」\nこれは適切なプライバシー・データリスク管理の実践に合致していますか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "一般消費者向けの公開AIチャットサイトを顧客のPIIのために使用することは、企業利用として一般的には許容されません。組織は、プロバイダーがデータをどのように保存・利用・共有するかを管理できず、契約上・規制上の義務への準拠を確保することもできません。会社のデバイスを使っているという事実は、データが企業の管理外の環境に送信され、しばしばより広範なデータ利用を許容する消費者向け利用規約の下で扱われるという事実を変えません。これを許容すると判断することは、プライバシー、機密性、コンプライアンスという基本要件を無視することになります。企業でのAI利用は、明確なデータ取り扱いの約束を持つ、ガバナンスされた契約ベースのサービスに依拠すべきであり、消費者向けのチャネルに依拠すべきではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 318,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersはカスタマーオペレーション全体にAIを適用したいと考えています。AIトランスフォーメーションリーダーとして、COOと現実的な期待値を設定するために、使用事例を適切な機能にマッピングしています。\n従来の予測モデルと比較して、生成AIに最も適したシナリオはどれですか。",
    "options": [
      { "letter": "A", "text": "サポートチケットを優先度別に分類する", "isCorrect": false },
      { "letter": "B", "text": "機器故障の確率を予測する", "isCorrect": false },
      { "letter": "C", "text": "顧客メールへの初回ドラフト回答を作成する", "isCorrect": true },
      { "letter": "D", "text": "複数市場の顧客セグメントごとの離反可能性を推定する", "isCorrect": false }
    ],
    "explanation": "顧客メールへの初回ドラフト回答の作成には、単にラベルや確率を割り当てるのではなく、流暢でコンテキストを踏まえた文章を生成するAIシステムが必要です。生成AI、特に大規模言語モデルは、顧客のメッセージを読み、関連する知識を統合し、担当者がレビューするためのカスタマイズされたドラフト回答を作成できます。こうした「Copilot」的なシナリオこそ、生成AIがナレッジワーカーを直接強化し、サービス対応のあり方を大規模に変える領域です。チケットの優先度付けは分類問題であり生成能力なしでも従来の教師あり学習で対応できます。故障確率の予測は予知保全のユースケースで通常回帰・分類でモデル化され、セグメントごとの離反推定は傾向モデリングや予測のタスクであり、生成的なテキストや画像ではなく正確な予測を必要とします。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 319,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Fabrikamは、品質検査のために毎月約800万枚の画像を一貫して処理するAzure AI Visionソリューションを展開しました。利用量は安定しており、今後もゆっくりと増加すると見込まれています。財務部門は、純粋な従量課金と比較して、予測可能な月額支出と割引を求めています。\nこの要件に最も合致するサブスクリプション・価格設定のアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "利用量が非常に予測可能であっても、すべてを従量課金のままにする", "isCorrect": false },
      { "letter": "B", "text": "該当するAzure AIサービスにコミットメントティアまたはプロビジョンドスループットプランを使用する", "isCorrect": true },
      { "letter": "C", "text": "容量が解放されると処理が停止するスポットVMにすべてのワークロードを移行する", "isCorrect": false },
      { "letter": "D", "text": "すべてのコストアラートを無効化し、年末にのみ支出を照合する", "isCorrect": false }
    ],
    "explanation": "コミットメントティアやプロビジョンドスループットモデルでは、基準となる利用量や容量にコミットすることで割引価格とより予測可能な月額課金を得られます。月間800万枚という安定した大量のワークロードに対しては、これがコスト構造を実際の利用量に合わせ、財務に信頼できる定常支出の見通しを提供します。安定して大量のワークロードを純粋な従量課金のままにしておくと、通常は利用可能な割引や予測可能性を放棄することになります。スポットコンピューティングはAzure AIサービスAPIのサブスクリプションモデルではなくインフラの割引・中断可能性に関するものであり、本番の検査プロセスでは中断は許容できない場合が多いです。コスト信号を無視して年末にのみ照合することは責任あるAIコスト管理とは正反対であり、予算超過のリスクを高めます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 320,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Tailwind Tradersは、Azureのプリペイメント(金銭的コミットメント)を含むエンタープライズ契約を結んでいます。彼らはAzure AI Foundryを使用し、Azureが直接販売するモデルと、Azure Marketplace経由で課金されるサードパーティプロバイダーのモデルを組み合わせて利用する予定です。\nCFOは、既存のAzureプリペイメントをこれらすべてのAIモデル課金に使用できるかどうかを尋ねています。\n最も正確な記述はどれですか。",
    "options": [
      { "letter": "A", "text": "Azureプリペイメントは、Azure AI Foundry内のすべてのプロバイダーモデルに例外なく使用できる", "isCorrect": false },
      { "letter": "B", "text": "Azureプリペイメントは、Azureが直接販売するモデルにのみ適用され、Marketplace経由で課金されるプロバイダーモデルには適用されない", "isCorrect": true },
      { "letter": "C", "text": "Azureプリペイメントはいかなるai課金にも使用できず、ストレージサービスのみに適用される", "isCorrect": false },
      { "letter": "D", "text": "Azureプリペイメントは開発・テスト用サブスクリプションにのみ使用でき、本番ワークロードには使用できない", "isCorrect": false }
    ],
    "explanation": "Azureプリペイメント(金銭的コミットメント)は、Azureが直接販売するモデルに対するAzureの課金には使用できますが、一般にAzure Marketplace経由で課金されるサードパーティプロバイダーのモデルには使用できません。この区別は財務計画において重要であり、Tailwindは既存のコミットメントで一部のAzure AI利用をカバーできますが、Marketplace経由で課金されるプロバイダーについては別途予算を確保する必要があります。すべてのプロバイダーをカバーできると見なすことは誤りであり、Marketplace課金が届いた際に予算上の驚きを招きます。Azureプリペイメントはストレージだけでなく多くのAzureサービス(一部のAI課金を含む)に適用できるため、ストレージ専用という見方も誤りであり、開発・テスト用途のみに限定されているわけではなく、使用範囲は商取引契約と組織によるコミットメントの配分方法に依存します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 321,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Contosoは、Azure AI言語ワークロードに対するコミットメントティアプランを検討しています。あるプロジェクトスポンサーは次のように主張しています。\n「コミットメントティアは、実際の利用量に関わらず常に安いので、高いレベルでコミットしても本当のデメリットはない。」\nコスト管理の観点から、これは正確ですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り", "isCorrect": true }
    ],
    "explanation": "コミットメントティアのような「前払い」モデルは、利用量がコミットレベルに近いか、それを上回る場合にのみ割引と予測可能な価格設定を提供します。Contosoが実際の消費量を超える容量にコミットした場合でも固定費を支払い続けることになり、従量課金と比較して実質的に過払いになります。良い実践は、過去および予測される利用状況を分析し、現実的なコミットメントレベルから始め、パターンが明確になるにつれて調整することです。コミットメントティアが「常に安い」と仮定することは、過少利用のリスクを無視しており、過剰なコミットメントは、適切に管理された従量課金やより小さなコミットメントティアと比較して総コストを増加させる可能性があります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 322,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ContosoのCEOは、既にアーキテクチャレビューボードとプロジェクトポートフォリオオフィスがあるのに、なぜAI評議会が必要なのかを問うています。AIトランスフォーメーションリーダーとして、AI評議会の独自の役割を説明する必要があります。\nAI評議会の主な目的を最もよく表している記述はどれですか。",
    "options": [
      { "letter": "A", "text": "すべてのAIマイクロサービスのデプロイメントパイプラインをレビューし、すべてのプルリクエストを承認する", "isCorrect": false },
      { "letter": "B", "text": "Copilotに関する質問を持つ従業員のための主要なヘルプデスクエスカレーション先となる", "isCorrect": false },
      { "letter": "C", "text": "AIの取り組みに対して部門横断的なガバナンスと戦略的方向性を提供する", "isCorrect": true },
      { "letter": "D", "text": "IT部門のすべてのデータエンジニアの日常的なスケジュール管理を担う", "isCorrect": false }
    ],
    "explanation": "AI評議会は、エンジニアリングやサポートチームとして機能するのではなく、企業レベルでのAIのガバナンスと戦略的方向性を提供するために存在します。AIの取り組みを事業成果、リスク許容度、責任あるAIの原則に整合させ、バラバラなプロジェクトの寄せ集めではなく、事業部門全体で一貫性のあるポートフォリオを確保します。コードやパイプラインのレビューはボードレベルのガバナンス機能ではなくエンジニアリングの責任であり、ヘルプデスクのエスカレーションは運用・サポート機能であり評議会はガードレールを定義してもサポートキューを運営しません。エンジニアのリソーススケジューリングはデリバリーマネジメントの業務であり、戦略的監督機関の範囲外です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 323,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamは、機密性の高いプロジェクト文書や社内チャットデータを閲覧できるAI Copilotを展開しています。あるマネージャーは、このCopilotが社内ネットワーク内でのみ利用可能であるため、追加のセキュリティ対策は不要だと主張しています。\nセキュアなAIの観点から、最も強調すべき要件はどれですか。",
    "options": [
      { "letter": "A", "text": "ID管理、最小権限、継続的な検証を徹底する", "isCorrect": true },
      { "letter": "B", "text": "社内ネットワークから発信されたリクエストは信頼する", "isCorrect": false },
      { "letter": "C", "text": "レイテンシを削減するためにAIトラフィックの暗号化を無効化する", "isCorrect": false },
      { "letter": "D", "text": "プロンプトや応答の記録が残らないようログ記録を避ける", "isCorrect": false }
    ],
    "explanation": "セキュアなAIはゼロトラストの原則に基づいており、ユーザーIDを明示的に検証し、データやツールへの最小権限アクセスを徹底し、ネットワークの位置を信頼するのではなく継続的にアクセスを検証します。機密データの上に位置するAI Copilotにとって、これは各ユーザーが許可された範囲のコンテンツのみを取得・生成できるようにし、すべての接続ポイントで強力な認証とポリシー適用を確保することを意味します。「社内ネットワーク=安全」という考え方は、ゼロトラストとセキュアなAIのガイダンスがまさに脱却を求めているものであり、攻撃者やマルウェアは境界内にも存在しえます。暗号化を無効化すると転送中のプロンプト・出力・トークンの保護が弱まりコンプライアンス違反を招く可能性があり、ログを完全に排除すると不正利用や攻撃の証拠が隠れてしまうため、セキュアなAIにはログの不在ではなく適切に統制されたログ記録が必要です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 324,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso財務部門は、四半期後の経営委員会向けレビューを準備しています。\nシナリオ\n次のことが必要です。\nWebと社内の戦略資料から得たマクロ経済の動向や競合の動きを、一貫した文章にまとめる\n地域別の収益、離反率、マージンを含む添付のExcelデータセットを深く分析し、業績が低迷している2つの市場で「何が変化したのか」を説明する\n彼らはMicrosoft 365 CopilotのResearcherとAnalystエージェントを使用したいと考えています。\nResearcherとAnalystの意図された使い方に最も合致するアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "Analystにマクロの文章を作成させ、ResearcherにExcelファイルからグラフを作成させる", "isCorrect": false },
      { "letter": "B", "text": "両方のタスクに標準のCopilot Chatを使用する。ResearcherとAnalystは技術者向けに限られる", "isCorrect": false },
      { "letter": "C", "text": "Webと業務コンテンツを横断する文章の作成にはResearcherを使い、その後Excelデータセットの分析とグラフ作成にAnalystを使う", "isCorrect": true },
      { "letter": "D", "text": "チームが1つのエージェントだけ学べば済むよう、すべてをAnalystで行う", "isCorrect": false }
    ],
    "explanation": "Researcherは、Webと業務コンテンツを横断する複数ステップのリサーチを行うために設計されており、スライドや文書で再利用できる構造化された、出典に基づく文章を返します。これはマクロ経済・競合動向の概観に適しています。Analystは、添付されたデータセットを扱い、表を探索し、グラフを生成し、地域を比較し、数値の変化を説明する、データアナリストのように振る舞うことに特化しています。まずResearcherで文章を作成し、その後Analystでデータセットを深掘りするという順序は、それぞれのエージェントの強みに合致しています。他の選択肢は役割を逆転させたり、両エージェントの利点を無視したり、片方のエージェントにあらゆるタスクを押し付けて得意分野を混同させたりしています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 325,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ContosoのAIトランスフォーメーションリーダーとして、あなたはCopilotやカスタムAIアプリにとってMicrosoft Graphがなぜ重要なのかを説明しています。あるステークホルダーは、Microsoft Graphが高いレベルで何をするのかを尋ねています。\nMicrosoft Graphの中核的な機能を最もよく表している記述はどれですか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365データへの統一API", "isCorrect": true },
      { "letter": "B", "text": "ローコードのモバイルアプリを設計するツール", "isCorrect": false },
      { "letter": "C", "text": "Azureで仮想マシンをホストするサービス", "isCorrect": false },
      { "letter": "D", "text": "人事記録専用のスタンドアロンデータベース", "isCorrect": false }
    ],
    "explanation": "Microsoft Graphは本質的に、ユーザー、グループ、メッセージ、ファイル、カレンダー、Teamsチャットなど、Microsoft 365サービス全体のデータとインテリジェンスにアプリが安全にアクセスできるようにする統一的なAPIサーフェスです。この単一のエンドポイントにより、AIソリューションやCopilotの体験が組織内のデータに接続する方法が簡素化されます。ローコードのモバイルアプリ構築はPower Appsのシナリオであり、Microsoft Graphの中核的な目的ではありません。仮想マシンのホスティングはAzureのコンピューティング機能であり、Graphの一部ではありません。Microsoft Graphは多くのサービスを横断するAPIであり、単一の人事データベースではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 326,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ContosoのAIトランスフォーメーションリーダーとして、あなたは経営幹部のステアリンググループに対し、生成AIが、営業予測や離反スコアリングに既に使われている予測モデルとどのように異なるのかを説明しています。\nこの文脈で生成AIを最もよく特徴づける記述はどれですか。",
    "options": [
      { "letter": "A", "text": "学習したパターンから新しいコンテンツを生成する", "isCorrect": true },
      { "letter": "B", "text": "既存のデータをカテゴリに分類するだけ", "isCorrect": false },
      { "letter": "C", "text": "決定論的なロジックでビジネスルールを実施する", "isCorrect": false },
      { "letter": "D", "text": "システムの健全性を監視し、アラートを発生させる", "isCorrect": false }
    ],
    "explanation": "生成AIモデルは、データ分布の根底にあるパターンを学習するように学習され、学習データに似ているものの、それをコピーしているわけではない新しい出力(テキスト、画像、コードなど)を生成できます。単に入力をスコアリング・ラベル付けするモデルから、従業員とともにメールやレポート、製品アイデアなどのコンテンツを共創できるモデルへの転換を意味し、組織全体のナレッジワークのあり方を変えます。既存のレコードにラベルを割り当てるのは分類モデルの役割であり、if/thenの明示的なロジックに依存するのはルールベースシステムやビジネスルールエンジンの役割であり、閾値や異常検知を使った監視・アラートは予測的・分析的なものであって生成的ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 327,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso Insuranceは、業務チーム向けの「Claims Insights Copilot」を設計しています。\n要件\nR1: スキャンされた請求書フォーム、レシートの画像、損傷写真からテキストと重要な詳細を抽出する\nR2: 請求担当者が、インデックス化されたポリシー文書、ガイドラインマニュアル、過去の請求メモに対して、セマンティック/ベクトル的な関連性を伴う自然言語で質問できるようにする\nR3: AIチームがモデルとツールを連携させ、Copilotを設定し、環境を管理し、ガバナンスと監視を適用できる中心的な場所を提供する\n提案されたソリューション\nAzure AI Visionを使用して、スキャンされたフォーム、レシート、写真に対してOCRと画像解析を行う\nAzure AI Searchを使用して、ポリシー文書、ガイドライン、過去の請求記録をインデックス化し、Copilot向けのセマンティック/ベクトル検索を提供する\nAzure AI Foundryを、Copilotを組み立て、VisionとSearchをツールとして連携させ、デプロイ・可観測性・ガバナンスポリシーを管理するための主要なワークスペースとして使用する\nこの提案されたソリューションは要件を満たしていますか。",
    "options": [
      { "letter": "A", "text": "はい", "isCorrect": true },
      { "letter": "B", "text": "いいえ", "isCorrect": false }
    ],
    "explanation": "Azure AI VisionはOCRと画像解析を提供することでR1に直接対応し、スキャンされたフォームや写真から関連情報を抽出できます。Azure AI Searchはポリシーと請求に関するコーパスをインデックス化し、Copilotが検索レイヤーとして呼び出せる自然言語・セマンティック・ベクトル/ハイブリッド検索機能を提供することでR2に対応します。Azure AI Foundryは、AIチームがこれらのサービスを連携させてCopilotに組み込み、ツールやモデルを設定し、ライフサイクルと環境を管理し、ソリューション全体にガバナンスと監視を適用できる統合プラットフォームとして機能することでR3に対応します。各要件は、画像からのデータ抽出(Vision)、テキストや記録に対する検索(Search)、Copilotの構築とガバナンス(Foundry)という、文書化された機能に明確に対応しており、R1〜R3に対して明らかなギャップはありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 328,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikamのマーケティングチームは、行動データ(訪問ページ、閲覧した製品、最新購買からの経過時間、頻度、支出額)に基づいて自然な顧客セグメントを発見したいと考えています。事前に定義されたセグメントラベルはなく、モデルにパターンを発見させたいと考えています。\n彼らはこのタスクにクラスタリングモデルを使用することを提案しています。\nこれはこのビジネスニーズに適したモデルの系統ですか。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "クラスタリングは、ラベルがない場合に類似性に基づいてデータポイントをグループ化する教師なし学習の手法です。自然な顧客セグメントを発見するためには、クラスタリングが自然な選択であり、顧客の行動パターンを明らかにし、マーケティングがそれを解釈してラベル付け(例:「お得好きな層」「ロイヤルな高価値顧客」など)できます。これを誤りとすることは、クラスタリングが適していないことを意味しますが、既存のラベルが存在しないセグメント発見というこの用途は、クラスタリングを使うべき典型的な例そのものです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 329,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "正誤判定\n記述\n典型的なAzureのAIアーキテクチャでは、Azure AI Visionを使って画像を解析しOCRを実行し、Azure AI Searchを使ってインデックス化されたコンテンツに対する検索・取得レイヤーを提供し、Azure AI Foundryを、これらのサービスを統合してガバナンスされたAIアプリケーションやCopilotを構築するワークスペースとして使用する。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは、印刷文字や手書き文字の読み取りを含め、画像や文書を解析するためのコンピュータービジョンサービスです。Azure AI Searchは、企業コンテンツをインデックス化し、多くのRAG型アシスタントが依存する強力なクエリパターンをサポートする検索エンジンです。Azure AI Foundryはこれらの上位に位置し、チームがモデルやツールを組み合わせ、VisionやSearchのようなサービスを単一のCopilotに統合し、ライフサイクル全体にわたってガバナンス・監視・デプロイを管理する統合プラットフォームです。これを誤りとすることは、いずれかのサービスが本来とは異なる主目的を持つ(例えばVisionがストレージサービスである、SearchがUIホストである、Foundryが単なる課金ポータルであるなど)ことを意味し、これらのサービスがAzure AIスタックの中で実際にどのように連携して使われるかと矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 330,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "食品メーカーのEvercrest Foods社は、AIトランスフォーメーションプログラムの一環として、品質に関する苦情を分類するモデルの改善に取り組んでいます。既存の事前学習済みモデルは、詳細なプロンプト、代表的な例、取得したポリシー情報を使ってテストされましたが、Evercrest社特有の専門用語を依然として誤って解釈し、正解率はわずか68%にとどまっています。\nこの変更を実装するにあたり、何を推奨すべきですか。",
    "options": [
      { "letter": "A", "text": "新しい基盤モデルを学習する", "isCorrect": false },
      { "letter": "B", "text": "検索インデックスに文書を追加する", "isCorrect": false },
      { "letter": "C", "text": "分類プロンプトの長さをすべて増やす", "isCorrect": false },
      { "letter": "D", "text": "事前学習済みモデルを微調整する", "isCorrect": true }
    ],
    "explanation": "微調整(ファインチューニング)が最も有効な次のステップです。Evercrest社には、レビュー済みでラベル付けされた多数の事例と、安定した分類タクソノミーがあり、プロンプトエンジニアリングや検索拡張だけでは必要な精度に達しないことも既に分かっています。事前学習済みモデルを微調整することで、ゼロから基盤モデルを作ることなく、Evercrest社特有の用語や不良分類のパターンにモデルの挙動を適応させることができます。新しい基盤モデルの学習は莫大なデータ・インフラ・専門知識・コストを要し、既存モデルを適応させれば十分なこの状況には過剰です。検索インデックスへの文書追加は最新の事実情報が必要な場合に有効ですが、ここでの課題は安定した社内タクソノミーに対する分類性能であり、ラベル付き事例とカテゴリの対応関係を教えるものではありません。プロンプトを単に長くすることは、既に詳細なプロンプトと代表例を試して効果がなかった段階を越えており、根本的な課題には対応しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 331,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "食品メーカーのEvercrest Foods社は、サプライヤー向けの品質ポータルを構築するAIトランスフォーメーションプログラムを進めています。このサプライヤーポータルは、Evercrest社のブランドを冠した公開向けの体験を提供する必要があります。パッケージの写真を処理し、苦情分類モデルを使用し、サプライヤーや品質管理システムと統合し、企業レベルの評価と監視をサポートする必要があります。\nどの2つの対応を推奨すべきですか。(2つ選択してください。)",
    "options": [
      { "letter": "A", "text": "すべてのサプライヤーにMicrosoft 365 Copilotのライセンスを購入する", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Foundryを使用して外部向けソリューションを構築する", "isCorrect": true },
      { "letter": "C", "text": "従業員のMicrosoft 365 Copilotのチャットを公開ポータルに公開する", "isCorrect": false },
      { "letter": "D", "text": "承認されたFoundry Toolsとモデルをソリューションに統合する", "isCorrect": true },
      { "letter": "E", "text": "Researcherを最終的なトランザクションシステムとして使用し、人による確認なしで品質記録の更新、サプライヤーへの罰則の承認、製品のリコール開始を行わせる", "isCorrect": false }
    ],
    "explanation": "このポータルは外部からのアクセス、Evercrestブランド、専用インターフェース、複数のAIサービス、企業統合、ライフサイクル管理を必要とするため、カスタムソリューションとして構築すべきです。Microsoft Foundryはモデルやエージェントの選定、評価、デプロイ、監視、スケーラブルなAIアプリケーション開発を支えるために設計されており、OCRと苦情分類に必要な承認済みのFoundry Toolsとモデルを統合することで、このポータルを実現できます。全サプライヤーへのMicrosoft 365 Copilotライセンス購入は、社外のサプライヤーにMicrosoft 365アカウントを要求してしまい、ブランド化されたポータルや専用のシステム統合を実現しません。従業員のCopilotチャットを公開することは、本番運用に必要な認証・監視・品質システム統合・制御されたワークフローを提供できず、意図しない社内情報を露出する恐れがあります。Researcherに人の確認なしで品質記録の更新やリコールの開始といった重大な意思決定を自律的に行わせることは、研究支援エージェントの用途を超えており、人による承認という責任の所在を損ないます。",
    "multiSelect": true,
    "requiredCount": 2,
    "tags": []
  },
  {
    "id": 332,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "食品メーカーのEvercrest Foods社は、AIトランスフォーメーションプログラムの一環として、全国展開するかどうかを決定する前に、統制されたパイロットを通じてAIソリューションを導入する必要があります。\n手順\n1. 承認されたソリューションをすべての製造工場に展開する。\n2. パイロットの使用事例、成功指標、利用者、影響を受ける業務プロセスを定義する。\n3. ガバナンスの所有権、リスク要件、承認責任を確立する。\n4. パイロット利用者とAIチャンピオンを研修し、フィードバックを収集し、パイロットの結果を評価する。\n正しい順序はどれですか。",
    "options": [
      { "letter": "A", "text": "2 → 3 → 4 → 1", "isCorrect": false },
      { "letter": "B", "text": "3 → 4 → 2 → 1", "isCorrect": false },
      { "letter": "C", "text": "3 → 2 → 4 → 1", "isCorrect": true },
      { "letter": "D", "text": "4 → 2 → 3 → 1", "isCorrect": false }
    ],
    "explanation": "Evercrest社はまず、ガバナンスの所有権を確立し、リスクと承認の枠組みを定義すべきです。パイロットを選定・運用する前に、誰が責任を負うのか、どのセキュリティ・プライバシー・法務・品質・責任あるAIの条件が適用されるのかを理解する必要があります。次に、パイロットの使用事例、参加者、基準指標、成功基準を定義します。その後、利用者とチャンピオンを研修し、サポートを提供し、フィードバックと測定結果を評価します。より広い展開は、パイロットが十分な価値、採用度、安全性、コスト、運用性能を示した後にのみ行うべきです。手順3が最初に来るのはガバナンスと責任の所在がパイロットの運用前に確立されていなければならないためであり、手順2が2番目に来るのは利用者を研修する前にパイロットの範囲と成功指標を定義する必要があるためであり、手順4が3番目に来るのは研修・運用・フィードバック・評価が統制されたパイロットの中で行われるためであり、手順1が最後なのはパイロットの結果が審査されるまで全国展開ができないためです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 333,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoは部門間でAIの出力を一貫させたいと考え、標準化に最も効果的なプロンプト手法はどれかを検討しています。\n一貫性を最も高める手法はどれですか。",
    "options": [
      { "letter": "A", "text": "役割の指示、手順、具体的な書式指定を与える", "isCorrect": true },
      { "letter": "B", "text": "モデルにトーンと構成を任せる", "isCorrect": false },
      { "letter": "C", "text": "創造性を促すため最小限のプロンプトにする", "isCorrect": false },
      { "letter": "D", "text": "制約を減らすため例を示さない", "isCorrect": false }
    ],
    "explanation": "役割設定・手順・制約・出力形式などを明確に指示するエンタープライズ向けプロンプトは、曖昧さを減らしモデルの判断余地を狭めるため、チーム間で再現性の高い一貫した結果が得られます。自由な指示や最小限のプロンプトでは出力のばらつきが増し、例を示さないことも予測可能なパターンの確立を妨げます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 334,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある組織は、機密文書やAPIにアクセスする社内AIアシスタントを導入しようとしています。セキュリティチームは、外部および内部からの不正利用を防ぎたいと考えています。\nこのAIシステムの重要なセキュリティ要件に最も適した対策はどれですか。",
    "options": [
      { "letter": "A", "text": "強力なID管理を実施し、データを暗号化し、アプリへのアクセスを制限する", "isCorrect": true },
      { "letter": "B", "text": "すべてのユーザーに公開アクセスを許可し、活動を一括ログ記録するだけにする", "isCorrect": false },
      { "letter": "C", "text": "ブロッカーを避けるためAPIキーを広く共有する", "isCorrect": false },
      { "letter": "D", "text": "レイテンシを減らすため暗号化を無効にする", "isCorrect": false }
    ],
    "explanation": "安全なAIシステムには強力な認証・認可、データの暗号化(転送時・保管時)、最小権限に基づくアプリレベルのアクセス制御が必要です。この組み合わせにより、モデルの不正利用とデータ漏えいの両方を防げます。ログ記録だけでは不十分であり、APIキーの広範な共有や暗号化の無効化はセキュリティとコンプライアンスを損ないます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 335,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある組織は生成AIチャットボットを試験導入しており、利用者数が数百人から地域をまたいで数万人規模に拡大する見込みです。セキュリティおよびコンプライアンスチームは、利用が拡大してもプラットフォームが強力なID管理、暗号化、各種規制要件をサポートすることを求めています。\nこのシナリオにおいて、生成AIにAzure AIサービスを利用する主な利点を最もよく表している説明はどれですか。",
    "options": [
      { "letter": "A", "text": "すべてのAIワークロードの運用コストをゼロに保証する", "isCorrect": false },
      { "letter": "B", "text": "クラウドを使わずノートPC上でのみモデルを実行する", "isCorrect": false },
      { "letter": "C", "text": "固定で一切拡張できないハードウェアのみを提供する", "isCorrect": false },
      { "letter": "D", "text": "クラウド規模の容量とエンタープライズ向けのセキュリティ・コンプライアンス管理を提供する", "isCorrect": true }
    ],
    "explanation": "Azure AIサービスは、ID管理・ネットワーク・暗号化・コンプライアンス機能とも統合された、弾力性のあるクラウド規模のインフラを生成AIワークロードに提供します。これにより、小規模なパイロットからグローバル展開まで、セキュリティやガバナンスの仕組みを再設計せずに拡張できます。運用コストをゼロにする、ローカル専用で実行する、拡張できない固定ハードウェアという選択肢は、いずれもこの要件に合いません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 336,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersの変革リーダーが、アーキテクチャの選択について事業部門向けに説明しています。\n「AIアシスタントにモデルを再トレーニングせずに、社内の最新コンテンツ(文書、チケット、メールなど)を踏まえて推論させたい場合は、アシスタントがまず検索エンジンやベクトルインデックスに問い合わせ、その結果をコンテキストとしてモデルに渡してから応答を生成するパターンを使うべきです。これは__________と呼ばれます。」\nこの文を最も適切に完成させる選択肢はどれですか。",
    "options": [
      { "letter": "A", "text": "プロンプトインジェクション", "isCorrect": false },
      { "letter": "B", "text": "検索拡張生成(RAG)", "isCorrect": true },
      { "letter": "C", "text": "ファインチューニング", "isCorrect": false },
      { "letter": "D", "text": "ゼロショットプロンプティング", "isCorrect": false }
    ],
    "explanation": "質問時に検索・ベクトルインデックスへ問い合わせ、取得結果をモデルへのコンテキストとして渡すという手順は、まさに検索拡張生成(RAG)のパターンです。モデルの重みを変更せずに、変化する社内コンテンツに追随できます。プロンプトインジェクションはセキュリティ上のリスクパターン、ファインチューニングは重みの更新、ゼロショットプロンプティングは例や検索を伴わない手法であり、いずれも当てはまりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 337,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Woodgrove Bankの各チームは、従業員の依頼内容の書き方によってAIアシスタントの結果が一貫しないと報告しています。\nこの出力品質のばらつきを説明する要因は何ですか。",
    "options": [
      { "letter": "A", "text": "LLMはほとんどの場合ユーザーの指示を無視する", "isCorrect": false },
      { "letter": "B", "text": "出力のランダム性が予測可能な動作を妨げている", "isCorrect": false },
      { "letter": "C", "text": "回答品質はユーザー入力ではなくモデルサイズで決まる", "isCorrect": false },
      { "letter": "D", "text": "プロンプトの明確さと構造が精度に大きく影響する", "isCorrect": true }
    ],
    "explanation": "プロンプトエンジニアリングは生成モデルの振る舞いに大きな影響を与えます。明確な指示、文脈情報、役割の指定、構造化された書式があると、モデルはより正確で一貫した出力を生成できます。これが欠けるとモデルはより広い前提で推測するため、チーム間で曖昧・不一致な応答になりやすく、プロンプトエンジニアリングは企業にとって重要なスキルとなります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 338,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure WorksのHR部門は「Workforce Insights Copilot」を試験導入しています。\n要件\nR1: 社内のエンゲージメント調査の要約、HR戦略資料、外部の人材トレンド調査を組み合わせたナラティブ形式の報告書を作成する\nR2: 添付データセット(人員数、離職率、社内異動)について、地域・部門別の傾向、異常値、要因を図表付きで分析する\nR3: リーダーがツールを自分で設定せずに「適切なエージェントを選べる」ようにシンプルな体験を維持する\n提案されたソリューション\nHRリーダーがHR資料、調査要約、外部研究を組み合わせた一体的で共有可能なナラティブを求める場合はResearcherを使用する\nHRアナリストが人材データをアップロードし、「どこで離職率が急増しているか」「前年と比べて何が変わったか」といった質問をする場合はAnalystを使用する\n「Researcher=ナラティブ型の調査、Analyst=データの深掘り」という簡単なガイダンスを提供する\nこの提案は要件を満たしていますか。",
    "options": [
      { "letter": "A", "text": "はい", "isCorrect": true },
      { "letter": "B", "text": "いいえ", "isCorrect": false }
    ],
    "explanation": "R1はResearcherが得意とする、社内コンテンツと外部情報を組み合わせた構造化ナラティブの作成に合致します。R2はAnalystが得意とする添付データセットの分析(図表作成、異常値の提示、地域・部門別の傾向説明)に合致します。R3もリーダーに詳細な設定を求めずシンプルな選択指針を示すことで満たされており、各要件がそれぞれのエージェントの強みに対応しているため、この提案は要件を満たしています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 339,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "正誤問題\n次の記述\nAzure AI Visionは通常、画像の解析と情報抽出(OCRを含む)に使用され、Azure AI Searchは通常、アプリケーションやコパイロット向けにコンテンツを索引化・検索するために使用され、Azure AI Foundryは通常、これらのサービスを統合してガバナンスされたAIソリューションを構築する中心的な場として使用されます。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは画像やドキュメントを解析し、テキスト抽出や視覚的特徴の検出を行うコンピュータービジョン機能を提供します。Azure AI Searchはコンテンツを索引化し、アプリケーションやコパイロットに適切な検索結果を届ける検索・取得層を提供します。Azure AI Foundryはこれらのサービスを組み合わせ、ガバナンス・監視・ライフサイクル管理を一元的に行うエンドツーエンドのプラットフォームとして機能するため、この記述は正しいです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 340,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるコンサルティング会社は、承認済みの社内文書に厳密に準拠したAI応答を求めています。\nグラウンディング(根拠付け)ソリューションの重要な要件は何ですか。",
    "options": [
      { "letter": "A", "text": "検索に信頼できる社内の情報源を使用する", "isCorrect": true },
      { "letter": "B", "text": "すべてのプロンプトを最小限の指示に減らす", "isCorrect": false },
      { "letter": "C", "text": "レイテンシ改善のため検索を無効にする", "isCorrect": false },
      { "letter": "D", "text": "モデルの一般知識のみに依存する", "isCorrect": false }
    ],
    "explanation": "グラウンディングとは、AIの出力が検証済みで承認された組織データに基づくようにすることです。システムは索引化された社内文書などの信頼できる情報源から情報を取得し、ハルシネーションを防ぎ正確性を維持する必要があり、これはコンプライアンスと信頼性の中核的要件です。プロンプトを最小化したり検索を無効化したり、モデルの一般知識だけに頼ることは、いずれもグラウンディングを損ないます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 341,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある国の保健機関は、臨床記録を要約するためにAIを活用したいと考えていますが、厳格な個人情報保護規制を遵守する必要があります。\nこの状況で安全なAI(セキュアAI)が重要なのはなぜですか。",
    "options": [
      { "letter": "A", "text": "生成される要約の創造性を高める", "isCorrect": false },
      { "letter": "B", "text": "機密データを保護し、アクセスを制御する", "isCorrect": true },
      { "letter": "C", "text": "コスト削減のため暗号化管理を行わない", "isCorrect": false },
      { "letter": "D", "text": "すべてのシステムログを全スタッフに共有する", "isCorrect": false }
    ],
    "explanation": "セキュアAIは、強力なアクセス制御、暗号化、ID管理、監視によって機密情報を保護します。医療や行政の文脈では、AIシステムは個人情報保護・安全性・規制要件を遵守する必要があり、セキュアAIの管理策はAI機能を維持しつつデータ漏えいや不正利用を防ぎます。創造性の向上は優先事項ではなく、暗号化の省略やログの無制限な共有はリスクを高めるだけです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 342,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamは応募者の履歴書を要約するために生成AIを導入しようとしています。経営陣は公平性と正確性を懸念しています。\nこのシステムを採用プロセスで使用する前に対処すべき主要なリスクは何ですか。",
    "options": [
      { "letter": "A", "text": "前処理なしでは特定のファイル形式を読み取れない可能性がある", "isCorrect": false },
      { "letter": "B", "text": "偏りを増幅させたり、採用判断に影響する詳細を作り出してしまう可能性がある", "isCorrect": true },
      { "letter": "C", "text": "混雑時に追加のGPU容量が必要になる可能性がある", "isCorrect": false },
      { "letter": "D", "text": "生成後の人によるレビューに対応できない", "isCorrect": false }
    ],
    "explanation": "生成AIシステムは、学習データに含まれる偏った傾向を意図せず強化したり、情報が不足している場合に詳細を作り出してしまう場合があります。特に採用のようなHRワークフローでは、これが法令遵守・公平性・責任あるAIの基準に直接影響するため、導入前に偏りのテスト、根拠付けされた検索、人による監視、明確なガバナンスを整備する必要があります。ファイル形式対応やGPU容量、人によるレビューの可否は、このシナリオにおける本質的な障壁ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 343,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso Manufacturingの変革推進室は「サプライヤーの耐久力」に関する取締役会向け資料を準備しています。\nシナリオ\n次のことが必要です。\nウェブ上のサプライチェーンニュース、社内のリスク評価、主要サプライヤーとの会議メモを組み合わせたナラティブを作成する\nリスクの高いサプライヤーの一部について、添付のExcelファイル(支出額、納期遵守率、不良率)を深く分析し、地域・カテゴリー別の主な要因と傾向を説明する\nMicrosoft 365 CopilotのResearcherとAnalystを使用したいと考えています。\nResearcherとAnalystの本来の使い方に最も合致するアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "複数のエージェントの学習コストを抑えるため、ナラティブとデータ深掘りの両方をAnalystで行う", "isCorrect": false },
      { "letter": "B", "text": "Researcherで Excelファイルを分析し、Analystで取締役会向けの複数ソースのナラティブを作成する", "isCorrect": false },
      { "letter": "C", "text": "Researcherでサプライヤー耐久力のナラティブを作成し、Analystでは Excelデータセットを分析・可視化する", "isCorrect": true },
      { "letter": "D", "text": "ResearcherとAnalystは主に技術者向けなので、標準のCopilot Chatのみを使用する", "isCorrect": false }
    ],
    "explanation": "Researcherは、ウェブ情報と社内コンテンツを組み合わせて引用付きの構造化されたナラティブを作成する、複数段階の深い調査タスクに適しており、ニュースやリスク評価、会議メモを組み合わせたサプライヤー耐久力のストーリーに適合します。Analystは添付データセットを直接扱い、図表作成やセグメント比較、数値の変化の説明を行うことに特化しており、リスクの高いサプライヤーの深掘り分析に最適です。両者の役割を入れ替えたり、標準のCopilot Chatだけで済ませたりすると、精度や洞察の質が下がります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 344,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある企業は、顧客サポートメールの量が変動し、エージェントの監督を維持しながら対応時間を短縮したいと考えています。\n実質的なビジネス価値をもたらすアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "AIが生成したすべての応答をエージェントに手動で書き直させる", "isCorrect": false },
      { "letter": "B", "text": "レビューなしで応答を完全に自動化する", "isCorrect": false },
      { "letter": "C", "text": "生成AIで返信を下書きし、エージェントが編集・承認する", "isCorrect": true },
      { "letter": "D", "text": "低利用量のチームのみにAI利用を限定する", "isCorrect": false }
    ],
    "explanation": "生成AIは、手作業を減らしながら拡張可能なコンテンツ生成が必要な場面で特に効果を発揮します。返信を下書きすることで、エージェントは「書く」作業から「確認する」作業へ移行でき、速度と一貫性の両方が向上します。このハイブリッドな運用は需要の急増に対応しつつ、生産性を高め、社内の品質基準を維持できるため、大きな価値をもたらします。すべてを書き直す、無監督で自動化する、利用を限定するといったアプローチはいずれも効果を損ないます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 345,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるコンサルティング会社は、文書が変更されるたびにモデルを再トレーニングせずに、常に最新のプロジェクト文書を反映するAIシステムを求めています。\nRAGはこの種のソリューションに何を加えますか。",
    "options": [
      { "letter": "A", "text": "モデルのために関連文書を取得する", "isCorrect": true },
      { "letter": "B", "text": "すべての文書で新しいモデルを学習させる", "isCorrect": false },
      { "letter": "C", "text": "レイテンシを減らすためプロンプトを短くする", "isCorrect": false },
      { "letter": "D", "text": "保管時にプロジェクトファイルを暗号化する", "isCorrect": false }
    ],
    "explanation": "RAGのパターンでは、まずインデックス(例: Azure AI Search)から関連する文書や文章を取得し、その内容をコンテキストとしてモデルに渡します。これにより、再トレーニングなしで最新データを反映した根拠のある回答を生成できます。これはまさに文書の変更が頻繁な状況で必要な仕組みです。新しいモデルの学習はファインチューニングであり、プロンプトの短縮や暗号化はRAGとは別の観点の対策です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 346,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるアナリティクスチームは、地域間を比較する際にAIモデルが時々偏った、または一貫性のない結果を出すことに気づきました。\n空欄を埋めてください。\n偏った信頼性の低いAI出力のよくある原因は、__________の低さです。",
    "options": [
      { "letter": "A", "text": "過度に複雑なプロンプト", "isCorrect": false },
      { "letter": "B", "text": "柔軟性のないライセンスモデル", "isCorrect": false },
      { "letter": "C", "text": "限られたネットワーク帯域幅", "isCorrect": false },
      { "letter": "D", "text": "データ品質", "isCorrect": true }
    ],
    "explanation": "欠損値、形式の不一致、地域間での代表性の偏りなど、基になるデータの品質が低いと、AIはその問題をそのまま学習・反映してしまい、モデルやプロンプトが適切に設計されていても偏った不安定な結果につながります。高品質で代表性のあるデータは信頼できるAIの基盤です。複雑なプロンプトやライセンスモデル、帯域幅は構造的な偏りの主な原因ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 347,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある経営陣はMicrosoft 365 CopilotとAzure AIサービスの全社展開を検討しています。生産性向上には期待していますが、AIがリスクプロファイルや運用コストをどう変えるかを懸念しています。\nこれらのAIソリューションを導入した場合の影響を最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "AIはデータガバナンスとプライバシー対応プロセスの必要性をなくし、コストを削減する", "isCorrect": false },
      { "letter": "B", "text": "AIはデータアクセスの範囲を広げ、リスクを増大させ、使用量に応じたコストを追加する", "isCorrect": true },
      { "letter": "C", "text": "AIはCPU使用率にのみ影響し、ビジネスへの影響はない", "isCorrect": false },
      { "letter": "D", "text": "AIは設定なしで自動的にセキュリティ、プライバシー、コスト管理を改善する", "isCorrect": false }
    ],
    "explanation": "AIを導入すると、強力なデータツールへアクセスできる人が増えるため、強固なセキュリティ・プライバシー・アクセス管理の重要性が高まります。また、トークン単位や従量課金のような新しいコスト要因も生じるため、継続的な監視と最適化が必要です。AIはガバナンスの必要性をなくすものではなく、ビジネスへの影響は明確にあり、セキュリティやコストの結果は設定やポリシーに依存します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 348,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるCIOは、個別のAIツールを場当たり的に導入するのではなく、Microsoft 365 Copilot、Microsoft Graph、Entra ID、Purview、Azure AIを活用したMicrosoft中心のAI戦略を選ぶかどうかを検討しています。最も重視しているのは、生成AIを大規模に活用しながらデータ漏えいリスクを抑えることです。\n統合されたMicrosoft AIソリューションの主な利点を最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "ユーザーが管理策を回避して任意の公開AIエンドポイントにデータを送信できる", "isCorrect": false },
      { "letter": "B", "text": "すべてのCopilotリクエストは匿名で、Microsoftクラウドに一切記録されない", "isCorrect": false },
      { "letter": "C", "text": "各AIリクエストはローカルデバイス上でのみ実行され、クラウドには一切送信されない", "isCorrect": false },
      { "letter": "D", "text": "AI呼び出しはMicrosoft 365からユーザーのID、権限、コンプライアンス管理を継承する", "isCorrect": true }
    ],
    "explanation": "統合されたMicrosoft AIソリューションでは、AIワークロードはMicrosoft 365やEntra IDの既存のID、権限、コンプライアンス管理を継承します。つまり、CopilotなどのMicrosoft AIサービスは既存のRBAC、DLP、機密ラベル、監査、Purviewの管理策を尊重し、これがリスク低減と安全性確保の中核となります。管理策の回避や記録の欠如、完全なローカル実行は、いずれもこの仕組みの実態と矛盾します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 349,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるグローバル銀行は、規制に関する問い合わせに答えるAIアシスタントを構築しており、回答が承認済みの社内文書に沿っていることを保証する必要があります。\nソリューションのグラウンディングに最も直接関係する要件はどれですか。",
    "options": [
      { "letter": "A", "text": "複数言語でのプロンプトをサポートする", "isCorrect": false },
      { "letter": "B", "text": "モデルをプライベートネットワーク内でホストする", "isCorrect": false },
      { "letter": "C", "text": "回答に承認済みの社内データを使用する", "isCorrect": true },
      { "letter": "D", "text": "応答の長さを固定する", "isCorrect": false }
    ],
    "explanation": "グラウンディングとは、モデルの回答が一般的な学習内容だけでなく、信頼できる組織承認済みのデータに基づくようにすることです。銀行の場合、AIは社内のポリシーや手順、ガイダンスを参照し、回答を元の文書までたどれるようにする必要があり、そのためには承認済みの社内データを索引化・検索して使用する仕組みが求められます。多言語対応やプライベートホスティング、応答長の制限は、根拠付けそのものを保証するものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 350,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある企業は、日常的な知識労働に費やす時間を減らすためにMicrosoft 365 Copilotを活用したいと考えています。すでにコンテンツの大半をWord、Excel、PowerPoint、Outlook、Teamsに保存しています。\nMicrosoft 365 Copilotに最も適した活用例はどれですか。",
    "options": [
      { "letter": "A", "text": "IoTセンサーデータのリアルタイム異常検知", "isCorrect": false },
      { "letter": "B", "text": "製品不良検出のためのカスタム画像認識モデルの学習", "isCorrect": false },
      { "letter": "C", "text": "既存のMicrosoft 365コンテンツからメールや文書を作成する", "isCorrect": true },
      { "letter": "D", "text": "全社のグローバルシステムを対象とした取引リスクの大規模バッチスコアリング", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、Word、Excel、PowerPoint、Outlook、Teamsといったアプリ内で、既存のメール・文書・チャット・ファイルを活用して下書き・要約・変換を行うために設計されています。既存コンテンツから直接メールや文書を作成することは、まさにCopilotの中核的な活用例です。IoTのリアルタイム異常検知はAzure AI/Azure Machine Learning向け、カスタム画像モデルの学習はAzure AI Vision向け、大規模バッチスコアリングはバックエンドのML/分析基盤向けの作業であり、いずれもCopilotの本来の用途とは異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 351,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある製造業の企業は、次の3つの要件を持つ新しいAIソリューションを設計しています。\n製造ラインのカメラ画像を自動的に解析すること、\n安全マニュアルや手順に関するセマンティック検索を提供すること、\nマルチモデルのRAGアプリを一元的に編成・管理すること。\nAzure AI Vision、Azure AI Search、Azure AI Foundryの役割を最もよく表す組み合わせはどれですか。",
    "options": [
      { "letter": "A", "text": "Visionはデータ保存、Searchはライセンス管理、FoundryはVPN制御", "isCorrect": false },
      { "letter": "B", "text": "Visionはメール振り分け、Searchはユーザー認証、Foundryはバックアップ処理", "isCorrect": false },
      { "letter": "C", "text": "Visionはテキスト翻訳、Searchはファイアウォール規則、Foundryはデバイスイメージング", "isCorrect": false },
      { "letter": "D", "text": "Visionは画像解析、Searchは検索・取得、FoundryはAIアプリの構築・管理", "isCorrect": true }
    ],
    "explanation": "Azure AI Visionは画像を処理・解析する高度なアルゴリズムを提供します。Azure AI Searchはコンテンツを索引化し、ベクトル検索やセマンティック検索を含む問い合わせを行い、RAGシナリオ向けに関連文書を取得します。Azure AI Foundryは、マルチモデルやRAGソリューションを含むAIアプリやエージェントを設計・管理・運用するための統合プラットフォームです。データ保存・ライセンス管理・VPN制御、メール振り分け・認証・バックアップ、翻訳・ファイアウォール・デバイスイメージングといった対応は、いずれもこれらのサービスの本来の役割と合致しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 352,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、一貫性があり、ブランドに沿った顧客サポートメールを求めています。Copilot Studioの事前学習済みモデルを使うか、ファインチューニングされたLLMを使うかを検討しています。\nこの違いを正しく表している説明はどれですか。",
    "options": [
      { "letter": "A", "text": "事前学習済みモデルはプロンプトに依存し、汎用的な能力を保持する一方、ファインチューニングされたモデルは内部パラメータを調整して特定領域に特化させる", "isCorrect": true },
      { "letter": "B", "text": "ファインチューニングされたモデルは、事前学習済みモデルと異なり、ハルシネーションを常に排除する", "isCorrect": false },
      { "letter": "C", "text": "事前学習済みモデルは業界固有の用語を理解できず、大きな追加作業なしでは業務に関係しない一般的な用語しか理解できない", "isCorrect": false },
      { "letter": "D", "text": "ファインチューニングされたモデルは、あらゆる場面で常に事前学習済みモデルより優れている", "isCorrect": false }
    ],
    "explanation": "事前学習済みモデルは幅広い一般知識を持ち、プロンプトだけで多くのタスクに対応できます。ファインチューニングはラベル付きのドメイン固有データでモデルの重みを調整し、一貫性やブランド適合性を高める手法です。ファインチューニングは強力ですが必須ではなく、多くのワークロードはプロンプト設計とグラウンディングだけで十分に機能します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 353,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoの戦略室は、レポートの要約を生成AIで自動化したいと考えています。同時にCOOは、業務パターンの異常検知にも生成AIを使いたいと考えています。あるコンサルタントは、両方の用途に同じ生成AIモデルを使うことを勧めました。\nこの提案が根本的に間違っているのはなぜですか。",
    "options": [
      { "letter": "A", "text": "生成AIモデルは、異常検知において従来のMLモデルよりも強力な分析能力を提供する", "isCorrect": false },
      { "letter": "B", "text": "両タスクともLLMが必要だが、異常検知には追加のファインチューニングだけが必要", "isCorrect": false },
      { "letter": "C", "text": "生成AIは新しいコンテンツを生成するものであり、異常検知には出力を生成しない予測・統計モデルが必要", "isCorrect": true },
      { "letter": "D", "text": "異常検知において予測モデルは時代遅れであり、生成AIに置き換えるべきだ", "isCorrect": false }
    ],
    "explanation": "生成AIは要約や下書き、コードなどのコンテンツ生成を目的として設計されています。異常検知は生成タスクではなく、不規則なパターンを識別するための分類・クラスタリング・統計分析が必要です。異常検知に生成LLMを用いることはタスクの種類とモデルの不整合を生み、リスクを高め精度を下げます。生成AIが異常検知に優れているとする考えや、予測・統計モデルが不要になるという考えはいずれも誤りです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 354,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるデジタルワークプレイスのリーダーは、Copilotが登場するアプリごとに具体的な生産性向上をマッピングしたいと考えています。特に、Word、Excel、Outlook、TeamsでCopilotの動作がどう異なるかに関心があります。\nこれらのアプリ全体でMicrosoft 365 Copilotができることを最もよく表す組み合わせはどれですか。",
    "options": [
      { "letter": "A", "text": "WordでC#コードをコンパイルし、ExcelでAzure VMを展開し、Teamsでファイアウォール規則を編集する", "isCorrect": false },
      { "letter": "B", "text": "Wordでテナント設定を変更し、OutlookでEntraテナントを作成し、Teamsでライセンスを管理する", "isCorrect": false },
      { "letter": "C", "text": "Excelで仮想ネットワークを作成し、PowerPointでDLPを設定し、Outlookでパスワードをリセットする", "isCorrect": false },
      { "letter": "D", "text": "Wordで文書を作成し、Excelで数式を提案し、OutlookとTeamsで会話を要約する", "isCorrect": true }
    ],
    "explanation": "Copilotは、Wordでは文書の作成・リライト・要約を行い、Excelでは数式の提案、表の分析、傾向の強調表示を行い、OutlookやTeamsではスレッドや会議の要約、返信の提案、アクション項目の抽出を行います。これはMicrosoft 365アプリに組み込まれた実際のCopilotの機能を反映しています。コードのコンパイルやファイアウォール編集、テナント・ライセンス管理、ネットワーク・セキュリティ設定といった操作は、いずれもCopilotのアプリ内機能ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 355,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある組織は、Dynamics 365のデータに関する質問に答え、社内APIを呼び出し、Microsoft 365 CopilotやTeamsの中で使用できるカスタムAIエージェントを作成したいと考えています。また、エージェントのライフサイクルをガバナンス・分析とともに中央で管理したいと考えています。\nこの種の拡張可能なエージェントシナリオに適した製品はどれですか。",
    "options": [
      { "letter": "A", "text": "WordとExcelのみのMicrosoft 365 Copilot", "isCorrect": false },
      { "letter": "B", "text": "カスタムエージェントを構築するためのMicrosoft Copilot Studio", "isCorrect": true },
      { "letter": "C", "text": "データを可視化するダッシュボードを作成するPower BI", "isCorrect": false },
      { "letter": "D", "text": "低レベルのモデルを学習させるAzure Machine Learning", "isCorrect": false }
    ],
    "explanation": "Microsoft Copilot Studioは、カスタムコパイロットやエージェントを構築・拡張・ガバナンスするためのSaaSエージェントプラットフォームです。企業データやツールに接続し、アクションやワークフローをサポートし、Microsoft 365の体験と統合され、ガバナンスと分析を提供するため、中央で管理されるライン業務向けコパイロットに最適です。Word/Excel内のCopilotは既存機能の利用に限られ、Power BIは分析・可視化、Azure Machine Learningはモデル学習・MLOpsが主目的であり、対話型エージェントの作成・統合には適していません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 356,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるプロダクトチームは、メール、ファイル、カレンダー、チャット、ユーザープロファイルといったMicrosoft 365全体のデータに一貫したセキュリティモデルでアクセスするAIアシスタントを設計しています。各ワークロードのAPIを個別に学習するのではなく、単一のAPIを呼び出したいと考えています。\nこのソリューションにおけるMicrosoft Graphの役割を最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "CopilotのLLMを保存するモデルホスティングサービス", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365データを読み書きするための統合API", "isCorrect": true },
      { "letter": "C", "text": "Microsoft 365のライセンス、ドメイン、テナント設定を管理するデスクトップコンソール", "isCorrect": false },
      { "letter": "D", "text": "SharePointやOneDriveのファイルをオフラインアクセス用にデバイスへキャッシュする同期エンジン", "isCorrect": false }
    ],
    "explanation": "Microsoft Graphは、メール・ファイル・チャット・ユーザー・グループなど、Microsoft 365や他のMicrosoftクラウドサービス全体のデータとインテリジェンスに、単一のセキュリティ・権限モデルの下でアクセスできる統合APIです。これにより、AI体験のためのデータ・コンテキスト層として機能する単一のエンドポイントが実現します。モデルホスティングやテナント管理、オフラインキャッシュはMicrosoft Graph本来の目的ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 357,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある取締役会は、モデルが技術的に「動いている」のに、なぜ責任あるAIのポリシーに時間を投資すべきかを尋ねています。彼らが特に懸念しているのは、長期的な信頼、規制上のリスク、ブランドの評判です。\nこの状況で責任あるAIが不可欠なのはなぜですか。",
    "options": [
      { "letter": "A", "text": "AIを公正・安全に保ち、法律や価値観に沿わせるために役立つ", "isCorrect": true },
      { "letter": "B", "text": "どんな状況でもAIが100%正確であることを保証する", "isCorrect": false },
      { "letter": "C", "text": "展開後の人による監視の必要性をなくす", "isCorrect": false },
      { "letter": "D", "text": "インフラコストの削減だけに焦点を当てる", "isCorrect": false }
    ],
    "explanation": "責任あるAIは、公平性、信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、説明責任に重点を置いています。これらの原則を設計と運用に組み込むことで、組織は法的・倫理的リスクを管理し、AIの影響を受ける人々を保護し、利用拡大に伴う関係者からの信頼を維持できます。完全な正確性の保証や人による監視の撤廃、コスト削減のみへの注力は、いずれも責任あるAIの本質ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 358,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織は、標準的な生産性タスクでMicrosoft 365 Copilotをすでに活用しています。特定の契約レビューのワークフローでは、カスタムの業務アプリや専門のSaaSシステムからデータを取得する必要がありますが、ユーザー体験はMicrosoft 365内に保ち、既存のセキュリティ・コンプライアンス管理を再利用したいと考えています。\nこのシナリオに最も適したアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "コネクタとエージェントでMicrosoft 365 Copilotを拡張する", "isCorrect": true },
      { "letter": "B", "text": "Microsoft 365 Copilotを独立したAzure AIアプリに置き換える", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365の外部で完全に動作する別のチャットボットを購入する", "isCorrect": false },
      { "letter": "D", "text": "プロジェクトを一時停止し、将来のCopilotのリリースを待つ", "isCorrect": false }
    ],
    "explanation": "これは典型的な「拡張」シナリオです。すでにMicrosoft 365 Copilotが導入されており、Microsoft 365の体験とガバナンスモデルの中にとどまりながら、追加のデータやワークフローを取り込みたいという状況です。Copilotコネクタ、カスタムエージェント、APIを利用してCopilotを拡張することで、全体を再構築したり連携のないツールを購入したりせずに対応できます。Copilotの置き換えはコストが増しM365との統合が失われ、外部のSaaSチャットボットは既存のID・データ・コンプライアンス管理を自然には引き継げず、何もしないことは現在の業務要件を満たしません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 359,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある現場チームは、共有デバイス、ブラウザ、携帯電話で作業することが多く、デスクトップ版のOfficeアプリを開かずに、安全にAIへ質問したり、エージェントを使ったり、時にはファイルをアップロードしたりしたいと考えています。\nこの用途に対するMicrosoft 365 Copilot Chatの説明として最も適切なものはどれですか。",
    "options": [
      { "letter": "A", "text": "広告付きで管理者による制御のない個人向けの消費者チャット", "isCorrect": false },
      { "letter": "B", "text": "デスクトップ版Officeアプリ内でのみ動作し、モバイルでは使えない", "isCorrect": false },
      { "letter": "C", "text": "管理者によるガバナンスのもとでウェブとモバイルでエンタープライズAIチャットを提供する", "isCorrect": true },
      { "letter": "D", "text": "開発者がAPI経由でのみ使用するバックエンド専用サービス", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilot Chatは、Microsoft 365 Copilotアプリを通じて、ウェブとモバイルで安全なエンタープライズAIチャットを提供します。エージェントの利用や管理者によるガバナンス、エンタープライズデータ保護に対応しており、常にデスクトップアプリにいるわけではないが業務対応のAI機能を必要とするユーザーに適しています。広告付きの消費者向けチャットではなく、デスクトップ限定でもなく、開発者専用のバックエンドサービスでもありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 360,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるデジタル変革チームは、業務ニーズをMicrosoftのAI製品群にマッピングしています。\nナレッジワーカーは既存のメール、文書、チャットからコンテンツを作成する支援を必要としています。\n事業部門は、社内APIや業務システムを呼び出せるカスタムコパイロットを求めています。\n開発者は、独自のアプリやウェブサイトにAIを組み込むためのAPIを必要としています。\nこれらのニーズをMicrosoftのAIサービスに最も適切にマッピングしているものはどれですか。",
    "options": [
      { "letter": "A", "text": "Officeでの作業にはMicrosoft 365 Copilot、カスタムエージェントにはCopilot Studio、カスタムアプリにはAzure AIを使用する", "isCorrect": true },
      { "letter": "B", "text": "メール作成、Teamsの要約、エンタープライズボットを含むすべての作業にAzure AIサービスを使用し、Copilotは完全に避ける", "isCorrect": false },
      { "letter": "C", "text": "Copilot Studioはテナント管理のみ、Microsoft 365 Copilotはローコードワークフロー、Azure AI Searchはチャットクライアントとして使用する", "isCorrect": false },
      { "letter": "D", "text": "文書作成にPower BI、チャットにMicrosoft Graph、ファイル保存専用としてのみDynamics 365 Copilotを使用する", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、Word、Excel、PowerPoint、Outlook、Teamsでの生産性向上シナリオに最も適しています。Copilot Studioは業務システムと統合するカスタムエージェントや拡張機能の構築に使用します。Azure AIサービス(およびAzure AI Foundry)は、カスタムアプリや体験にAIを組み込むためのAPIとモデルを提供します。このマッピングは各業務を適切な層に対応させています。メール・文書のようなM365コンテンツに生のAzure AIのみを使う、Copilot Studioをテナント管理に使う、Power BI・Graph・Dynamics 365 Copilotを誤った用途に割り当てるといった組み合わせは、いずれも説明されたシナリオと合致しません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 361,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある企業は、FinanceとLegalの一部の重度利用者からCopilotを小規模に開始しつつ、より多くの一般スタッフにも時々Copilot Chatを使わせたいと考えています。すでに所有しているMicrosoft 365プランの一部には、基本的なCopilot Chat機能が含まれています。\n柔軟性とコストの両方を最もよく両立するライセンス戦略はどれですか。",
    "options": [
      { "letter": "A", "text": "利用状況にかかわらず、全員に月額のフルCopilotライセンスを付与する", "isCorrect": false },
      { "letter": "B", "text": "重度の日常利用者も含め、全ユーザーに従量課金のみを使用する", "isCorrect": false },
      { "letter": "C", "text": "一部のMicrosoft 365プランに含まれるCopilot機能だけに依存し、追加ライセンスは一切購入しない", "isCorrect": false },
      { "letter": "D", "text": "日常的な利用者には月額ライセンスを付与し、時々利用するユーザーには従量課金を使用し、利用可能な場所では含まれているチャット機能を活用する", "isCorrect": true }
    ],
    "explanation": "毎日利用する重度ユーザーには、固定の月額ユーザーライセンスの方が予測しやすく、しばしばコストも抑えられます。利用頻度の低いユーザーには、実際の使用量に応じて課金される従量課金制でコストを管理できます。一部のMicrosoft 365サブスクリプションにすでにある程度のCopilot Chatが含まれている場合は、追加ライセンスを重ねる前にまずそれを活用すべきです。全員にフルライセンスを与える、重度利用者にも従量課金を使う、含まれる機能のみに依存するという方法は、いずれもコストや柔軟性の面で不適切です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 362,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある小売業者は、AIへの投資先を検討しています。一部の業務は単純なルール参照ですが、他の業務は大量かつ変化し続けるデータの分析を伴います。\n機械学習が最もビジネス価値を生むシナリオはどれですか。",
    "options": [
      { "letter": "A", "text": "すべての売上に単一の固定割引率を適用する", "isCorrect": false },
      { "letter": "B", "text": "大量の取引データにおける変化するパターンを検出する", "isCorrect": true },
      { "letter": "C", "text": "毎週同じ静的なニュースレターを全顧客に送付する", "isCorrect": false },
      { "letter": "D", "text": "重量と地域に基づいて表から固定の配送料を参照する", "isCorrect": false }
    ],
    "explanation": "機械学習は、購買行動の変化、不正パターン、需要シグナルの検出など、大量で変化し続けるデータの中からパターンを見つける必要がある場面で優れた効果を発揮します。これらは単純なルールでは対応しきれず、過去および継続的なデータから学習するモデルの恩恵を受けます。固定割引の適用や静的なニュースレター配信、配送料のテーブル参照は、学習を必要としない単純な業務ルールの範囲です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 363,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある変革リーダーがこう主張しています。「生成AIにAzure AIサービスを使えば、Azureがデータの分離とガバナンスをすべて自動的に処理してくれるので、アクセス制御やコンプライアンスについて何も設定する必要はない。」\n正誤問題:\nこの発言は:",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り。Azureでも分離には設定が必要である。", "isCorrect": false },
      { "letter": "C", "text": "一部の地域でのみ正しい", "isCorrect": false },
      { "letter": "D", "text": "誤り。分離とガバナンスは設定する必要がある。", "isCorrect": true }
    ],
    "explanation": "Azure AIサービスは強力なセキュリティ・コンプライアンス機能を提供しますが、ID管理、ネットワーク分離、データアクセス、ガバナンス(RBAC、プライベートネットワーキング、ログ記録、ポリシーなど)は依然として自分で設定する必要があります。プラットフォームはツールを提供するだけで、組織固有のルールを設定なしに自動的に適用するわけではありません。セキュリティとガバナンスが「自動」だと考えるのは重大な誤解であり、地域によってデータ常駐やコンプライアンスの選択肢は異なりますが、どの地域でも適切な設定の必要性がなくなるわけではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 364,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あるCOOは、ナレッジワーカーにとって生成AIが即効性のある価値を発揮できる領域を知りたいと考えています。メール、文書、社内ナレッジベースにわたる活用例を検討しています。\nこの対象者にとって生成AIの中核的な利点を最もよく表すシナリオはどれですか。",
    "options": [
      { "letter": "A", "text": "すべてのシステムで毎晩データベースのバックアップを実行する", "isCorrect": false },
      { "letter": "B", "text": "拠点間のネットワーク通信を暗号化する", "isCorrect": false },
      { "letter": "C", "text": "業務コンテンツの下書き作成と要約を加速する", "isCorrect": true },
      { "letter": "D", "text": "複数リージョンで仮想マシンをプロビジョニング・パッチ適用する", "isCorrect": false }
    ],
    "explanation": "生成AIは、メール、報告書、提案書、会議の要約など、テキスト中心のコンテンツを大規模に下書き・要約・変換・再構成することに特に優れています。これはナレッジワーカーが日々行う高頻度でテキスト中心の作業そのものであり、ここでの改善は生産性と時間短縮に直結します。バックアップ、暗号化、仮想マシンのプロビジョニングは、いずれもインフラ・運用タスクであり、生成AIの得意領域ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 365,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるグローバルサポート組織は、次のことを行いたいと考えています。\n録音された通話の文字起こしと翻訳、\n感情分析とキーフレーズの抽出、\n請求書やフォームからの構造化データ抽出。\nカスタムモデルの学習を最小限にし、主に事前構築済みの機能を使いたいと考えています。\nこれらのニーズに最も適したAzureのアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "Azure Machine Learningを使用してすべてのモデルを設計・学習する", "isCorrect": false },
      { "letter": "B", "text": "音声、感情分析、フォーム抽出にPower BIレポートを使用する", "isCorrect": false },
      { "letter": "C", "text": "音声、言語、文書向けの事前構築済みAPIを備えたAzure AIサービスを使用する", "isCorrect": true },
      { "letter": "D", "text": "すべての処理をMicrosoft 365 Copilotのみで行う", "isCorrect": false }
    ],
    "explanation": "Azure AIサービスは、音声・言語・文書処理などのための事前構築済みかつカスタマイズ可能なAPIを提供するため、モデルをゼロから学習させずに、文字起こし・翻訳・感情分析・フォーム抽出のソリューションを組み合わせて構築できます。これは、カスタムMLを最小限にし、価値提供までの時間を短縮するという要件に合致します。Azure Machine Learningは事前構築済みサービスで解決できる場合には過剰であり、Power BIは分析・可視化向け、Microsoft 365 Copilotは通話全体のパイプラインや請求書抽出ではなくM365アプリ内の知識作業に重点を置いています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 366,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある企業は、営業、HR、業務、カスタマーサービス全体にAIを展開する計画を立てています。各チームが独自に試行しており、経営陣は重複した取り組み、不統一な基準、管理されていないリスクを懸念しています。\nこの組織にとって効果的なAI委員会の構造を最もよく表すものはどれですか。",
    "options": [
      { "letter": "A", "text": "AI予算をときどき承認するだけのIT専任グループ", "isCorrect": false },
      { "letter": "B", "text": "AI戦略、リスク、倫理を監督する部門横断型のグループ", "isCorrect": true },
      { "letter": "C", "text": "年に一度AIのアイデアを出し合う持ち回りのインターン集団", "isCorrect": false },
      { "letter": "D", "text": "すべての社内AI意思決定を行うベンダー主導の委員会", "isCorrect": false }
    ],
    "explanation": "効果的なAI委員会は、事業部門のリーダー、IT、データ、セキュリティ、法務、リスク、コンプライアンスなど部門を横断して構成されます。方向性を定め、投資の優先順位を決め、影響の大きいプロジェクトを審査し、AI導入が企業の価値観・ポリシー・規制上の義務に沿っていることを確実にします。IT専任のグループは法務・リスク・事業の視点を欠き、不定期なアイデア出しの場は継続的なガバナンスを提供せず、ベンダー主導の委員会では内部のガバナンス責任が失われます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 367,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある銀行は、AIを活用したローン事前審査ツールの導入を準備しています。リスク、法務、コンプライアンスの各チームは、このシステムが公平性、信頼性、安全性、プライバシー、セキュリティ、包括性、透明性、説明責任といった責任あるAIの基準を満たしていることを確認したいと考えています。\nこれらの責任あるAIの要件を最も直接的に支える行動はどれですか。",
    "options": [
      { "letter": "A", "text": "展開前に影響評価を行い、公平性、安全性、プライバシーをテストする", "isCorrect": true },
      { "letter": "B", "text": "信頼性、安全性、セキュリティ、ユーザーの信頼よりも速度とコストを優先する", "isCorrect": false },
      { "letter": "C", "text": "客観性を保つために人によるレビューを排除する", "isCorrect": false },
      { "letter": "D", "text": "モデル学習の精度指標のみに焦点を当てる", "isCorrect": false }
    ],
    "explanation": "展開前に構造化された影響評価を行い、公平性・信頼性/安全性・プライバシー・セキュリティをテストすることは、責任あるAIの基準を実践に落とし込む具体的な方法です。これにより、組織は害をもたらす可能性を特定し、異なる集団への影響を評価し、顧客に影響が及ぶ前に緩和策や管理策を実施できます。速度とコストを安全性より優先すること、人によるレビューを排除すること、精度指標だけに注目することは、いずれも責任あるAIの原則に反します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 368,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの経営陣は、生成AIが従来のルールベースのシステムとどう異なるかを簡潔に理解したいと考えています。特に、既存データから新しいコンテンツを生成できる点に注目しています。\n生成AIを最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "学習データに含まれるパターンから新しいコンテンツを生成する", "isCorrect": true },
      { "letter": "B", "text": "固定の業務ルールを取引記録のみに適用する", "isCorrect": false },
      { "letter": "C", "text": "文書を変更せずに保存・取得する", "isCorrect": false },
      { "letter": "D", "text": "エンドユーザーデバイスでOSの更新を実行する", "isCorrect": false }
    ],
    "explanation": "生成AI(大規模言語モデルなど)は、大規模な学習データからパターンを学習し、そのパターンに基づいてテキスト・画像・コードなどの新しいコンテンツを生成します。あらかじめ用意された応答から選ぶだけではなく、プロンプトや文脈に応じて新しい出力を作り出します。固定ルールの適用や単純な保存・取得、OS更新は、いずれも学習や生成を伴わないため生成AIの特徴とは異なります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 369,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある銀行は、過去のラベル付きデータから学習したパターンに基づいて、受信した顧客メールを自動的に「不正リスクが高い」または「通常」として分類したいと考えています。出力は、ケースを振り分けるための離散的なラベルである必要があります。\nこのニーズに最も適したモデルの種類はどれですか。",
    "options": [
      { "letter": "A", "text": "文書間の類似検索のための埋め込みモデル", "isCorrect": false },
      { "letter": "B", "text": "ラベル付きメールで学習された教師あり分類モデル", "isCorrect": true },
      { "letter": "C", "text": "将来の取引量を予測する時系列予測モデル", "isCorrect": false },
      { "letter": "D", "text": "画像内のオブジェクトを検出する画像認識モデル", "isCorrect": false }
    ],
    "explanation": "これは典型的な教師あり分類問題です。「不正リスク」と「通常」というラベル付きの例があり、新しいメールごとに離散的なカテゴリーを出力させたいという要件に合致します。これらのラベルで学習された分類モデルが適切な手法です。埋め込みモデルは意味的な類似検索に役立ちますが直接のラベル付けには使われず、時系列モデルは時間経過とともに変化する連続値向け、画像認識モデルはテキストのみのメール分類には適していません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 370,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある組織では、有望なAIパイロットが複数ありますが、部門ごとに利用状況が低く不安定です。経営陣は、展開の調整、チェンジマネジメント、コミュニケーション、業務成果の測定を行う導入チームを設置することにしました。\nこの導入チームに最も効果的な構造はどれですか。",
    "options": [
      { "letter": "A", "text": "インフラを管理するITエンジニアのみ", "isCorrect": false },
      { "letter": "B", "text": "他のメンバーを持たない単独の経営スポンサー", "isCorrect": false },
      { "letter": "C", "text": "事業、IT、チェンジマネジメントのリーダーからなる部門横断型チーム", "isCorrect": true },
      { "letter": "D", "text": "内部の所有権や意見を一切持たない外部ベンダーチーム", "isCorrect": false }
    ],
    "explanation": "AI導入チームには部門を横断した代表者が必要です。成果を担う事業部門のリーダー、技術を理解するITおよびデータチーム、組織全体で行動変化を促すチェンジ・コミュニケーションのリーダーです。この組み合わせにより、ユースケースの優先順位付け、リスク管理、トレーニングの調整、組織全体での効果測定が可能になります。IT専任チームは技術のみに焦点を当て、単独のスポンサーはビジョンを示せても大規模な実行はできず、ベンダー専任チームは内部の所有権を欠き日常業務に変化を組み込めません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 371,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるチームは、最初の業務課題の定義から本番運用まで、MLモデルを構築・運用する方法を体系化しようとしています。従うべき高レベルの段階を整理したいと考えています。\n機械学習ソリューションの典型的なライフサイクルを最もよく表す順序はどれですか。",
    "options": [
      { "letter": "A", "text": "データを収集し、モデルを展開し、その後に学習させ、最後に課題を定義する", "isCorrect": false },
      { "letter": "B", "text": "まずモデルを展開し、結果を監視し、その後でデータを収集・整形する", "isCorrect": false },
      { "letter": "C", "text": "アプリケーションコードを書き、本番環境に展開し、後からモデルを接続する", "isCorrect": false },
      { "letter": "D", "text": "目標を定義し、データを準備し、学習・評価を行い、その後展開・監視する", "isCorrect": true }
    ],
    "explanation": "標準的なMLライフサイクルは、まず事業目標を定義し、次にデータを収集・準備し、続いてモデルを学習・評価し、最後に本番環境へ展開して監視するという流れです。時間が経つと、監視結果が再学習や改善に反映され、サイクルが完結します。課題の定義より先にデータ収集や展開を行う、データ準備の前にモデルを展開する、モデルを後から「取り付ける」といった順序は、いずれもMLの基本原則に反し、手戻りの原因になります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 372,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある企業はAIのライセンスとインフラに投資していますが、多くのチームは孤立したパイロットの段階にとどまっています。関係者は、どのユースケースを優先すべきか、どのように価値を測定すべきか、AIが既存の役割やプロセスをどう変えるかが分からないと言っています。\n導入が停滞している理由を最もよく説明する障壁はどれですか。",
    "options": [
      { "letter": "A", "text": "明確なユースケースと強力なスポンサーシップ", "isCorrect": false },
      { "letter": "B", "text": "明確なロードマップとチェンジプランの欠如", "isCorrect": true },
      { "letter": "C", "text": "各部門に配置された専任のチャンピオン", "isCorrect": false },
      { "letter": "D", "text": "正式なトレーニング、コミュニケーション、サポート", "isCorrect": false }
    ],
    "explanation": "AI導入のよくある障壁は、明確なロードマップとチェンジプランの欠如、つまり優先順位付けされたユースケース、定義された指標、段階的な展開戦略がないことです。これがないと、組織は散発的な実験が「パイロットの域」から抜け出せず、拡大・再現可能な価値につながりません。明確なユースケースやスポンサーシップ、チャンピオン、トレーニング・コミュニケーションは、本来は導入を促進する要素であり、障壁ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 373,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksは、Copilotの利用者を500人から10,000人に拡大する予定です。Finance部門は、プロンプトの長さ、グラウンディングに使う文脈、出力サイズがAI利用コストの見積もりにどう影響するのかを尋ねています。\nこれらの要因がコストに影響する理由を正しく説明しているのはどれですか。",
    "options": [
      { "letter": "A", "text": "ライセンスコストはユーザー数のみに基づいて決まり、トークン消費量の影響を受けない", "isCorrect": false },
      { "letter": "B", "text": "トークンの使用量はモデルの応答速度に影響するが、課金には影響しない", "isCorrect": false },
      { "letter": "C", "text": "コストは基盤となるAIモデルの規模のみに基づき、使用状況とは無関係である", "isCorrect": false },
      { "letter": "D", "text": "生成AIの課金は、入力・グラウンディングデータ・出力を含む処理トークンの総量に主に基づく", "isCorrect": true }
    ],
    "explanation": "Azure OpenAIなどの生成AIサービスの課金は、トークン単位で計算されます。各リクエストには入力トークン(プロンプト+グラウンディング)、出力トークン(モデルが生成したコンテンツ)、必要に応じてシステムプロンプトや埋め込みが含まれます。トークン数が多いほどコストは直接増加し、特にエンタープライズ規模ではその影響が大きくなるため、プロンプトの最適化、応答のキャッシュ、利用ポリシーの徹底が重要なコスト管理策となります。ユーザー数のみに基づくライセンスやトークンが課金に無関係という説明、モデル規模のみでコストが決まるという説明は、いずれも誤りです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 374,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある戦略チームは、経営幹部向け資料の作成を支援したいと考えています。まず、ウェブと業務コンテンツの両方を参照した、出典の明確な詳細リサーチブリーフが必要です。その後、Finance部門は複数のExcelおよびCSVファイルに対してPythonによる分析を行い、図表やシナリオを作成したいと考えています。\nMicrosoft 365 CopilotのResearcherとAnalystエージェントを、どのように使うべきですか。",
    "options": [
      { "letter": "A", "text": "Analystで出典を収集しレポートを作成し、Researcherで売上データに対してPythonを実行する", "isCorrect": false },
      { "letter": "B", "text": "ResearcherとAnalystのどちらを使っても良い。リサーチとデータ分析において全く同じ機能を提供する", "isCorrect": false },
      { "letter": "C", "text": "複数ソースのリサーチにはResearcherを使い、データ分析にはAnalystを使う", "isCorrect": true },
      { "letter": "D", "text": "ResearcherとAnalystは業務データに安全に接続できないため、どちらも使用しない", "isCorrect": false }
    ],
    "explanation": "Researcherは、ウェブと業務コンテンツの両方を参照し、構造化された出典付きのブリーフを作成する複数段階のリサーチタスク向けに設計されています。Analystはデータ分析エージェントで、データファイルを扱い、安全なサンドボックス内でPythonを実行し、図表・表・シナリオを生成できます。両者を組み合わせることで、リサーチと数値分析の両方のニーズをカバーできます。両者の役割を逆にする、機能が同一であるとする、業務データに安全に接続できないとする説明は、いずれも誤りです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 375,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある大企業は、数千人の従業員にMicrosoft 365 Copilotを展開しています。導入チームは、各地域・部門に、良い利用方法を実践し、ベストプラクティスを共有し、現場からのフィードバックを集める「頼れる存在」となる人材を拡張可能な形で作りたいと考えています。\n効果的なAI/Copilotチャンピオンプログラムを最もよく表す説明はどれですか。",
    "options": [
      { "letter": "A", "text": "すべてのAIポリシーを作成する中央のITチーム", "isCorrect": false },
      { "letter": "B", "text": "ツールを設定しすべての重要な意思決定を行う外部コンサルタントのグループ", "isCorrect": false },
      { "letter": "C", "text": "AI予算を承認するごく少数の経営幹部", "isCorrect": false },
      { "letter": "D", "text": "導入を推進し、仲間を助ける意欲的なユーザーのネットワーク", "isCorrect": true }
    ],
    "explanation": "効果的なチャンピオンプログラムは、AIを推進し、実践的なヒントを共有し、仲間を助け、導入チームへフィードバックを伝える、意欲的なエンドユーザーのネットワークを構築します。チャンピオンは業務の現場に近い存在であるため、変化を促す説得力のある声となり、ガイダンスやガードレール、トレーニングを改善するための重要なフィードバックループにもなります。中央のITチームや外部コンサルタント、経営幹部だけでは、現場に根付いたピアサポートの役割を代替できません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 376,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "異なるチームが同じ生成AIモデルを使っていますが、結果に大きな差が出ています。一部のチームは長く曖昧なプロンプトを書き、他のチームは明確な役割、例、制約を伴う構造化された指示を使っています。\n空欄を埋めてください。効果的なプロンプトエンジニアリングは、主に生成モデルの出力の__________を改善します。",
    "options": [
      { "letter": "A", "text": "AI製品のライセンス条件", "isCorrect": false },
      { "letter": "B", "text": "応答の信頼性と関連性", "isCorrect": true },
      { "letter": "C", "text": "データセンターの物理的セキュリティ", "isCorrect": false },
      { "letter": "D", "text": "モデルの学習データセットのサイズ", "isCorrect": false }
    ],
    "explanation": "プロンプトエンジニアリングは、意図を明確にし、文脈を提供し、形式を制約し、モデルの振る舞いを誘導することで、出力の信頼性と関連性に直接影響します。明確なプロンプトは曖昧さを減らし、モデルが話題に沿った完全で期待に合致した回答を返す可能性を高めます。ライセンス条件や物理的セキュリティは商取引・運用上の問題であり、学習データセットのサイズは展開前に決まっているため、いずれもプロンプトの影響を受けません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 377,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの組織は、社内のナレッジに関する回答に生成AIを試験導入しています。あるパイロット利用者は、「システムは時々詳細を作り出し、間違っていても自信満々に話す」と報告しています。\n空欄を埋めてください。このシナリオにおける生成AIの主要なリスクは__________であり、モデルが自信を持って誤った情報を生成することを指します。",
    "options": [
      { "letter": "A", "text": "複雑なプロンプト長の最適化", "isCorrect": false },
      { "letter": "B", "text": "ハルシネーション(幻覚)または情報の捏造", "isCorrect": true },
      { "letter": "C", "text": "GPU使用率の高い追跡", "isCorrect": false },
      { "letter": "D", "text": "予期しないユーザーライセンスの変更", "isCorrect": false }
    ],
    "explanation": "生成モデルはハルシネーション(幻覚)または捏造と呼ばれる現象を起こすことがあり、一見筋の通った、しかし誤っている、あるいは検証できない内容を返すことがあります。これはエンタープライズ環境における中核的な信頼性リスクであり、グラウンディング、検索拡張生成(RAG)、人によるレビュー、評価の仕組みといった緩和策が必要です。プロンプトの長さの最適化やGPU使用率、ライセンスの変更は、このリスクそのものを指す用語ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 378,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あるCFOは、生成AIの利用を小規模なパイロットから全社展開へ拡大する提案を検討しています。継続的な運用コストをどう考え、投資が見返りにつながるかどうかを知りたいと考えています。\n生成AIのコストとROIを管理する戦略的なアプローチを最もよく表す行動はどれですか。",
    "options": [
      { "letter": "A", "text": "すべての機能を全員に有効化し、2年後にコストを見直す", "isCorrect": false },
      { "letter": "B", "text": "固定のライセンスコストのみが重要なので、トークン使用量は無視する", "isCorrect": false },
      { "letter": "C", "text": "レイテンシの指標のみに焦点を当て、業務上の成果は見ない", "isCorrect": false },
      { "letter": "D", "text": "トークン消費量を追跡し、利用ポリシーを設定し、削減された作業時間を測定する", "isCorrect": true }
    ],
    "explanation": "生成AIのコストは一般に、トークン消費量(プロンプト+コンテキスト+出力)、利用者数、モデルの選択に左右されます。責任ある戦略とは、利用状況を監視し、ポリシーやガードレールを設定し、AIの利用を削減された作業時間やスループット、収益への影響といった測定可能な成果に結び付けることです。これにより、どこを拡大・最適化・縮小すべきかを判断できます。測定せずに全機能を有効化すること、トークンベースのコストを無視すること、業務成果を見ずにレイテンシだけに注目することは、いずれも投資を正当化できません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 379,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "あなたの会社は、小規模なAI実験から数十の本番AIワークロードへ移行しています。経営陣は「シャドーAI」を避け、各AIシステムが展開前にリスク・データ利用・コンプライアンスの観点で審査され、展開後も明確な責任が保たれることを望んでいます。\nAI利用に関する強固なガバナンスの原則を最もよく表すアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "各チームが中央の監督なしに任意の公開AIツールを選べるようにする", "isCorrect": false },
      { "letter": "B", "text": "モデルの性能のみに焦点を当て、規制を無視する", "isCorrect": false },
      { "letter": "C", "text": "ポリシーを定義し、責任者を割り当て、AIプロジェクトにリスク審査を義務付ける", "isCorrect": true },
      { "letter": "D", "text": "ベンダーにすべての規則を決めさせ、組織は社内ポリシーを持たない", "isCorrect": false }
    ],
    "explanation": "有効なAIガバナンスには、文書化されたポリシーと基準、明確な役割と責任、AIプロジェクトに対する体系的なリスク・影響評価が含まれます。また、規制や技術の進化に合わせたログ記録、監視、継続的な更新も含まれます。これにより、AIは場当たり的な実験から、管理され監査可能な能力へと変わります。中央の監督なしで公開ツールを使う、性能のみに注目して規制を無視する、ベンダーに全てを委ねることは、いずれもガバナンスの典型的な失敗例です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 380,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織は、AIシステムが人を第一に考え、潜在的な害を減らし、社会的な価値観に沿った形で構築・利用されることを保証するための枠組みを設計しています。この枠組みでは、集団間の公平性、様々な条件下での信頼性と安全性、プライバシーとセキュリティの尊重、多様なユーザーのための包括的な設計、システムの仕組みに関する明確なコミュニケーション、そして技術的な性能や速度だけでなく結果に対する人の責任を考慮する必要があります。\nこの説明に最も合致する概念はどれですか。",
    "options": [
      { "letter": "A", "text": "セキュアAI", "isCorrect": false },
      { "letter": "B", "text": "責任あるAI", "isCorrect": true },
      { "letter": "C", "text": "何をおいても革新を優先する姿勢", "isCorrect": false },
      { "letter": "D", "text": "透明性AI", "isCorrect": false }
    ],
    "explanation": "この文章は、Microsoftなどが定義する責任あるAIを描写しています。公平性、信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、説明責任といった原則に基づく実践であり、AIが信頼でき、人の価値観に沿った形で設計・開発・運用されるようにすることを目的としています。セキュアAIは主にシステムとデータの保護に焦点を当てた一部分であり、「何をおいても革新を優先する」姿勢はガードレールや潜在的な害を無視するという点でほぼ正反対であり、透明性はこの原則群の一つに過ぎず全体を表すものではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 381,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある行政機関は新しいAIシステムを展開し、人々にその仕組みと判断に影響する要因を理解してもらいたいと考えています。学習・評価に使用したデータ、存在する限界や失敗モード、使用すべき場面と使用すべきでない場面、動作に影響する主な設定の選択肢を説明する文書を公開しています。また、運用者や影響を受ける人々が、このシステムに依拠するかどうか、どのように依拠するかを判断できるよう「透明性に関する説明資料」も提供しています。\nこのシナリオが最もよく表しているAIの原則または実践はどれですか。",
    "options": [
      { "letter": "A", "text": "性能の最適化", "isCorrect": false },
      { "letter": "B", "text": "セキュアAI", "isCorrect": false },
      { "letter": "C", "text": "AIにおける透明性", "isCorrect": true },
      { "letter": "D", "text": "コスト効率の良いAI", "isCorrect": false }
    ],
    "explanation": "この説明は、AIシステムがどのように機能するか、どのようなデータを使用しているか、どのような限界があるか、システム所有者がどのような選択をできるかを文書化し、システムを理解可能にするというAIの透明性の原則に合致します。Microsoftの透明性に関する説明資料は、まさにこの原則を支えるために、関係者にモデルの動作やシステム設計への洞察を提供することを目的としています。性能の最適化は速度や効率に関するものであり、セキュアAIはデータやシステムの保護(アクセス制御や暗号化など)に焦点を当てており判断の説明とは異なり、コスト効率の良いAIは財務的な最適化であり文書化や関係者の理解とは無関係です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 382,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "正誤問題\n次の記述\nResearcherは主に、ウェブと業務コンテンツを組み合わせて構造化されたレポートにする長文・複数ソースのリサーチを目的としており、Analystは主に、添付されたデータファイルを扱い、図表や比較、データが示す内容の説明を生成することを目的としています。",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": true },
      { "letter": "B", "text": "誤り", "isCorrect": false }
    ],
    "explanation": "Researcherは、Copilotにより深いリサーチの過程をたどらせ、社内外の情報源から根拠を集め、構造化された共有可能なナラティブを作成させたい場合に選ぶエージェントとして位置付けられています。Analystは、ExcelやCSVなどのデータセットがあり、Copilotにデータアナリストのように表を調査させ、可視化を生成させ、数値変化の要因を解釈させたい場合に選ぶエージェントです。この記述は正しく、両者の役割を逆にすると誤った使い方を招くため、誤りとする選択肢は適切ではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 383,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織は、文書の下書き作成、メールや会議の要約を行い、既存のSharePoint、OneDrive、メールボックスのデータを直接扱えるAIアシスタントを求めています。また、企業のID管理、コンプライアンス、データ所在地の要件を遵守する必要があります。\nこのシナリオに最も適したCopilotの提供形態はどれですか。",
    "options": [
      { "letter": "A", "text": "業務データに接続されたMicrosoft 365 Copilot", "isCorrect": true },
      { "letter": "B", "text": "ウェブデータのみを使用するMicrosoft 365 Copilot Chat", "isCorrect": false },
      { "letter": "C", "text": "個人アカウントを使用する消費者向けMicrosoft Copilot", "isCorrect": false },
      { "letter": "D", "text": "一般的な消費者向けウェブ検索用のCopilot in Windows", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、組織・学校向けテナントのために設計され、Microsoft Graphデータ(メール、ファイル、チャット、カレンダー)とウェブ情報を基に動作します。Microsoft 365アプリに組み込まれ、企業のID管理、ガバナンス、コンプライアンス管理を遵守するため、まさにこの組織が必要とする条件に合致します。Microsoft 365 Copilot Chatは既定ではウェブデータを主な根拠とし組織全体のコンテンツに同じ形で推論するわけではなく、消費者向けMicrosoft CopilotやCopilot in Windowsは企業データやコンプライアンス要件を想定していません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 384,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるマネージャーは、Microsoft 365 Copilotを有効にすると、サインインしているユーザーがアクセス権を一度も持っていない文書を含め、AIが「テナント内のすべて」を見られるようになるのではないかと心配しています。\n正誤問題:\n「Microsoft 365 Copilotはユーザーの権限を無視し、サインインしているユーザーがアクセス権を持たない場合でも、テナント内のすべてのファイルを見ることができる。」",
    "options": [
      { "letter": "A", "text": "正しい", "isCorrect": false },
      { "letter": "B", "text": "誤り。Copilotは必要に応じて権限を上書きできる。", "isCorrect": false },
      { "letter": "C", "text": "誤り。Copilotは既存のユーザー権限を尊重する。", "isCorrect": true },
      { "letter": "D", "text": "正しい。ただしSharePoint内のファイルに限る。", "isCorrect": false }
    ],
    "explanation": "Microsoft 365 Copilotは、Microsoft Graphを通じてユーザーのIDと権限を利用します。検索など他のM365の体験と同様に、サインインしているユーザーがすでにアクセスを許可されている業務コンテンツしか表示できません。Copilotは新たなアクセス権を付与するものではなく、既存のセキュリティ境界の中で動作します。権限を無視するという説明や権限を上書きできるという説明は仕組みを誤って表しており、同じ権限モデルはSharePoint、OneDrive、Exchange、Teamsなど全体に適用されるため、SharePointのみに限定されるという説明も誤りです。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 385,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikamの法務部門は、会社の条項ライブラリに根拠を置き、Microsoftのエコシステム内で安全に動作し、ハルシネーションを最小限に抑えた契約書の一次要約をAIで作成したいと考えています。\nこれらの要件を最も満たすアプローチはどれですか。",
    "options": [
      { "letter": "A", "text": "Azure AI SearchとAzure AI FoundryでホストされたLLMを用いた検索拡張生成(RAG)ソリューション", "isCorrect": true },
      { "letter": "B", "text": "ユーザー入力のみから要約を生成する公開LLM", "isCorrect": false },
      { "letter": "C", "text": "オープンなウェブのグラウンディングデータを使用するMicrosoft 365 Copilot Chat", "isCorrect": false },
      { "letter": "D", "text": "検索パイプラインを持たず、過去の契約書のみで学習させたファインチューニング済みモデルに、回帰モデルを組み合わせたもの", "isCorrect": false }
    ],
    "explanation": "RAGアーキテクチャでは、Azure AI Searchが関連文書を取得し、その文脈をLLMと組み合わせて根拠のある正確な要約を生成します。Azure AI Foundryは安全なホスティング、監視、ガバナンスを実現し、法務のワークフローにとって重要です。この構成はハルシネーションを最小限に抑え、出力が承認済みの社内情報源に厳密に基づくことを保証します。グラウンディングのない公開LLMは不足情報を作り出し、ウェブのグラウンディングでは法務上のプライバシー・コンプライアンス・正確性の要件を満たせず、検索機能を持たないファインチューニング済みモデルは情報が不足した際に「推測」してしまいます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 386,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "あなたの組織は、複数の部門にわたって生成AIへの投資をどこに優先すべきかを検討しています。一部の業務は場当たり的で量が少なく、他の業務は多くのユーザーにわたる繰り返しの多いテキスト中心の作業を大量に伴います。\n空欄を埋めてください。生成AIは通常、__________を伴う業務で最大の価値を発揮します。",
    "options": [
      { "letter": "A", "text": "明確なガードレールのもとでの大規模かつ繰り返し可能なコンテンツ生成", "isCorrect": true },
      { "letter": "B", "text": "常に経営幹部が行わなければならない一回限りの方針決定", "isCorrect": false },
      { "letter": "C", "text": "静的な参照テーブルに保存された固定の税率", "isCorrect": false },
      { "letter": "D", "text": "受付での来訪者バッジの手作業による承認", "isCorrect": false }
    ],
    "explanation": "生成AIは、メール・要約・下書き・報告書といった高頻度で標準化されたコンテンツ・ナレッジワークフローにおいて、定められたガードレールの範囲内で業務を自動化・加速できる場面で最も力を発揮します。業務の頻度と標準化の度合いが高いほど、自動化と拡張による累積的な価値も大きくなります。経営幹部のみが判断する一回限りの業務や、固定の税率参照、来訪者バッジの手作業承認は、いずれも量が少なく定型的であるため、生成AIの追加価値は限られます。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 387,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersの変革リーダーが社内向けガイダンスを作成しています。「添付のExcelやCSVファイルを調査し、図表を生成し、業績に関するデータに基づいた仮説を検証することが主な目的であれば、主に________を使用すべきです。」\nこの文を最も適切に完成させる選択肢はどれですか。",
    "options": [
      { "letter": "A", "text": "Researcher", "isCorrect": false },
      { "letter": "B", "text": "Analyst", "isCorrect": true },
      { "letter": "C", "text": "標準のCopilot Chat", "isCorrect": false },
      { "letter": "D", "text": "Copilot Studio", "isCorrect": false }
    ],
    "explanation": "Analystは「仮想データアナリスト」として位置付けられ、添付されたデータセットを直接扱います。図表の作成、セグメントの比較、指標の時間変化の説明ができ、ExcelやCSVファイルを調査して業績に関する仮説を検証するという説明に合致します。Researcherはウェブと業務コンテンツを組み合わせた深いリサーチ向けであり、標準のCopilot Chatは簡単な質問には対応できても体系的なデータ分析には向かず、Copilot Studioはカスタムコパイロットの設計・管理のための構築環境であり、実際のデータ分析を行う推論エージェントではありません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 388,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Tradersは、スタッフが次のような質問をできる「Safety Copilot」を構築したいと考えています。\n「過去6か月間でForklift 12に関連する事案は何件あり、どのような対応が取られたか?」\n次のことができるサービスが必要です。\n安全報告書、事故記録、PDF、ガイダンス文書を索引化する\n全文検索とセマンティックスタイルの検索をサポートし、コパイロットのRAGパターンに組み込む\n空欄を埋めてください。この検索・取得機能を最もよく提供するAzureサービスは__________です。",
    "options": [
      { "letter": "A", "text": "Azure AI Vision", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Search", "isCorrect": true },
      { "letter": "C", "text": "Azure AI Foundry", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Translator", "isCorrect": false }
    ],
    "explanation": "Azure AI Searchは、構造化・非構造化コンテンツを索引化し、全文検索とセマンティックスタイルの検索のためのAPIを公開する検索・取得サービスです。アプリケーションやコパイロットの下に位置する取得層として設計されており、モデルが回答を生成する前に、安全報告書や記録から関連する文書や文章を返します。Azure AI Visionは画像レベルでの解析(OCRや物体検出など)に重点を置き、テキストコーパス全体の汎用検索には使われません。Azure AI Foundryは一般的にAzure AI Searchを使って取得を実現する側であり、取得エンジン自体ではありません。Azure AI Translatorは言語翻訳に重点を置き、安全関連コンテンツの索引化・検索には使われません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 389,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure Worksは、管理者向けの「HR Policy Copilot」を計画しています。\nシナリオ\n次のことが必要です。\n現行のHRポリシー、福利厚生、地域による違いに関する管理者の質問に回答する\n回答がモデルの一般知識だけでなく、最新の承認済みポリシー文書に根拠を置いていることを保証する\nポリシーが変更されるたびにモデルを再トレーニングまたはファインチューニングせずに、コンテンツを迅速に更新する\n設計チームは次のような構成を提案しています。\nHRポリシーをチャンク分割し、検索エンジンまたはベクトルストアに索引化する\nユーザーの質問ごとに、最も関連性の高いポリシーの断片を取得する\nそれらの断片をコンテキストとしてモデルに渡し、回答を生成させる\nこのチームが採用しているパターンは何であり、なぜこの場面に適しているのですか。",
    "options": [
      { "letter": "A", "text": "モデルがHRポリシーを永続的に記憶するようにファインチューニングする方法。ポリシーが変更された際に最も速く更新できる", "isCorrect": false },
      { "letter": "B", "text": "検索拡張生成(RAG)。モデルは推論時に取得したポリシー内容に回答の根拠を置く", "isCorrect": true },
      { "letter": "C", "text": "純粋なプロンプトエンジニアリング。ポリシーマニュアル全体を毎朝システムプロンプトに貼り付ける", "isCorrect": false },
      { "letter": "D", "text": "データマスキング。モデルが制約なく一般化できるよう、プロンプトからポリシー内容を取り除く", "isCorrect": false }
    ],
    "explanation": "このチームが採用しているのは明らかに検索拡張生成(RAG)です。ユーザーの質問は取得層に送られ、インデックスから関連するポリシーの断片を取得し、それをコンテキストとしてモデルに渡します。これにより、ポリシーが変更されるたびにモデルを再トレーニングすることなく、現行のポリシー文書に根拠を置いた回答が可能になります。常に最新で追跡可能である必要がある企業コンテンツに適した方法です。ファインチューニングはモデルの重みに知識を焼き込むため更新が遅く高コストであり、「再トレーニング不要」という要件に反します。マニュアル全体をプロンプトに貼り付ける方法は脆弱で非効率であり、コンテキスト制限に達し、的を絞った取得や関連度のランキングも得られません。データマスキングはプロンプトからポリシー内容を取り除くため、根拠付けを改善するどころか損なうことになります。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 390,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikam Healthは、臨床医向けの「Ward Rounds Copilot」を構築しています。\n要件\nR1: タブレットで撮影したホワイトボードのメモ、患者ラベル、印刷された病棟リストの写真からテキストを抽出する\nR2: 医師が臨床ガイドライン、現地のポリシー、匿名化されたケースサマリーについて、自然言語を使ったセマンティックに関連性の高い検索結果で質問できるようにする\nR3: デジタルチームがモデルやツールを接続し、コパイロットを設定し、ライフサイクル・セキュリティ・監視を管理できる統合環境を提供する\n提案されたソリューション\n病棟からの写真に対してOCRと画像解析を行うためにAzure AI Visionを使用する\nガイドライン、ポリシー、ケースサマリーを索引化し、コパイロット向けにセマンティック検索を提供するためにAzure AI Searchを使用する\nチームがモデル、ツール(VisionやSearchを含む)、ライフサイクルポリシーを組み合わせるワークスペースとしてAzure AI Foundryを使用する\nこの提案されたソリューションは要件を満たしていますか。",
    "options": [
      { "letter": "A", "text": "はい", "isCorrect": true },
      { "letter": "B", "text": "いいえ", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは画像内のテキストを読み取り・解釈できるため、タブレットで撮影したホワイトボードのメモ、ラベル、印刷されたリストをカバーするR1に適しています。Azure AI Searchはガイドライン、ポリシー、ケースサマリーに対する索引化とセマンティックスタイルの検索を提供するため、臨床医が関連コンテンツを取得できるR2に適しています。Azure AI Foundryは、これらのサービスを一つのコパイロットに組み合わせ、相互作用を設定し、ライフサイクル・セキュリティ・監視を管理する単一の場所をデジタルチームに提供するため、R3に適しています。要件と提案されたマッピングの間に明らかなギャップはなく、VisionがR1、SearchがR2、FoundryがR3をそれぞれ満たしているため、この提案は要件を満たしています。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 391,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "大手グローバル銀行が、リテール融資の意思決定を支援する生成AIシステムを試験導入している。部門横断のレビューグループは、本格展開前にこのシステムが責任あるAIの基準(公平性、信頼性と安全性、プライバシーとセキュリティ、包括性、透明性、アカウンタビリティ)を満たしていることを確認したいと考えている。\nAIライフサイクル全体でこれらの基準を最も実効性のある形で運用するアクションはどれか。",
    "options": [
      { "letter": "A", "text": "SDLC(ソフトウェア開発ライフサイクル)に組み込んだ責任あるAIのプレイブックを作成し、各原則とリスクレベルごとにチェックリスト、テスト、承認プロセスを設け、さらに展開後のモニタリングを行うことで、すべての新しい利用事例を評価・追跡できるようにする。", "isCorrect": true },
      { "letter": "B", "text": "一度限りの必須倫理研修を実施し、出席記録を証拠として保管した後は、研修内容を文書に記載しさえすれば、追加のレビューなしにチームが有用と判断したAI機能を自由にリリースできるようにする。", "isCorrect": false },
      { "letter": "C", "text": "ベンダーのモデルカードとSLAに依拠し、外部の認証があれば自社内での利用における公平性、プライバシー、アカウンタビリティの要件はすべて満たされていると見なす。", "isCorrect": false },
      { "letter": "D", "text": "各プロダクトオーナーに簡単な倫理方針を書かせるが、それをセキュリティやリスクのプロセスとは別に扱い、正式な承認手続きは設けない。", "isCorrect": false }
    ],
    "explanation": "正解はAである。設計・構築・運用の各段階に責任あるAIの原則を組み込み、原則ごとの明確な期待値、リスクに応じた管理策、文書化された意思決定、継続的なモニタリングを設けることで、公平性・安全性・プライバシー・セキュリティ・包括性・透明性・アカウンタビリティを形だけのものではなく実質的なものにできる。研修だけで済ませたり、ベンダー任せにしたり、リスク管理と無関係な方針表明に留めたりしても、実際のシステムの仕様策定・テスト・監視には影響を与えられない。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 392,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある企業はMicrosoft 365 E3/E5を使用する従業員4,000名を抱えている。経営陣は次のことを望んでいる:\nほとんどの従業員には軽度・不定期なCopilot利用\n400名の「パワーユーザー」には各アプリでのフルのMicrosoft 365 Copilot体験\n追加のフルライセンスを前もって導入しなくても、一部のエージェントシナリオを試せること\nあなたは主要なCopilotライセンスの種類の違いを説明し、財務部門がオプションをモデル化できるようにするよう求められている。\n最も正確な説明はどれか。",
    "options": [
      { "letter": "A", "text": "一部のCopilot体験は対象となるMicrosoft 365サブスクリプションに含まれており、フル機能のMicrosoft 365 Copilotは月額のユーザー単位アドオンとしてライセンスされ、特定のCopilotおよびエージェントのシナリオはAzureサブスクリプションを通じた従量課金(pay-as-you-go)で利用できる。", "isCorrect": true },
      { "letter": "B", "text": "すべてのCopilot機能は従量課金のみで提供され、月額ライセンスは存在せず、Microsoft 365サブスクリプションには標準でCopilot機能は一切含まれない。", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365 Copilotはユーザーあたり一括前払いの永久ライセンスとしてのみ販売されており、従量課金はテナント外で動作する非Microsoft製AIツール専用である。", "isCorrect": false },
      { "letter": "D", "text": "従量課金は内部向けボット専用、月額ライセンスは外部の顧客向け利用専用であり、含まれる機能はオンプレミスのOffice展開に限定される。", "isCorrect": false }
    ],
    "explanation": "正解はAである。現在、対象となるMicrosoft 365プランには一部のCopilot Chat機能が標準で含まれ、よりリッチでMicrosoft Graphに基づくアプリ内体験を得るにはMicrosoft 365 Copilotを月額ユーザー単位のアドオンとして購入でき、特定の利用量ベースのシナリオはAzure経由の従量課金で利用できる。他の選択肢は、Microsoft 365プランに含まれるCopilot Chatや月額ライセンスの存在を無視し、実際の商用モデルにない永久ライセンスを想定し、あるいは「社内向けか社外向けか」といった誤った区分でライセンス体系を説明している。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 393,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksは営業・サポート部門向けに3か月間の生成AIパイロットを実施した。財務部門は、ユーザー満足度は高いものの、Azureベースの LLM APIへの支出が急増していると報告している。AIトランスフォーメーションリードとして、拡大展開前にコストを管理し、ROIを評価する方法をCFOに説明する必要がある。\n実際にコストが発生する仕組みと、ROIをどのように評価すべきかを最もよく反映している見解はどれか。",
    "options": [
      { "letter": "A", "text": "主なコスト要因は事前に確保したインフラであり、クラスターをプロビジョニングした後はトークン量の影響はほとんどないため、最適化は月額の固定キャパシティを最小化することに重点を置くべきである。", "isCorrect": false },
      { "letter": "B", "text": "エンタープライズ契約を結べば総コストは実質的に固定され、トークン使用量は主にレイテンシーに影響するだけで支出にはほぼ影響しないため、ROIはユーザーが送信したプロンプトの数を数えることで推定できる。", "isCorrect": false },
      { "letter": "C", "text": "利用コストは主に処理されたトークン数(入力・出力)、使用モデル、コンテキスト長などの設定によって決まるため、最適化にはプロンプトとアーキテクチャの設計が含まれる。ROIは、その可変コストに対して、対応時間の短縮、成約率の向上、やり直しの減少など、測定可能な業務成果と関連づけて評価すべきである。", "isCorrect": true },
      { "letter": "D", "text": "生成AIのROIは、トークンコストと利用状況が予測しにくいため、少なくとも12か月間の本番運用後にのみ算出すべきであり、パイロット期間中に機能利用やワークフロー別のコストを詳細にテレメトリで追う必要はない。", "isCorrect": false }
    ],
    "explanation": "正解はCである。マネージドLLMサービスでは可変コストの主な要因が処理トークン数であり、能力の高いモデルや長いコンテキストウィンドウほどコストが上がるため、小規模モデルの活用やプロンプト最適化、最大出力長の制限といったアーキテクチャ上の工夫が重要なレバーとなる。同時に、ROIは対応時間の短縮やエスカレーションの減少、成約率の向上といった業務インパクトを増分のトークン支出と比較して評価すべきであり、ワークフローや機能単位のテレメトリで裏付ける必要がある。他の選択肢はマネージドLLM APIが主に使用量ベースの料金体系である実態を見誤っており、またパイロット期間こそコストと成果の関係を把握し展開前に調整すべき好機であることを無視している。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 394,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある中規模企業は以下を検討している:\n一部の個人が私物のカードでCopilot Proを購入すること\n中核の知識労働者向けにMicrosoft 365 Copilotライセンスを購入すること\nその他全員がブラウザで無料のCopilotアプリを試せるようにすること\n財務部門は、課金方法だけでなく機能の違いについても説明を求めている。\n最も正確な説明はどれか。",
    "options": [
      { "letter": "A", "text": "Copilot Proは個人向けであり、主にWebに基づくインテリジェンスを使って個人のMicrosoft 365アプリを強化するものである。一方、Microsoft 365 Copilotは法人向けの製品であり、テナント全体でMicrosoft Graphに基づく体験を追加し、管理者による制御とコンプライアンス統合を備えている。", "isCorrect": true },
      { "letter": "B", "text": "Copilot ProとMicrosoft 365 Copilotは機能・価格・ガバナンスモデルがまったく同じであり、組織が決めるべきことは従業員が個人のクレジットカードで支払うか、企業の調達プロセスを通すかだけである。", "isCorrect": false },
      { "letter": "C", "text": "Microsoft 365 Copilotは、Copilot Proユーザーが1人でもいるテナントであれば無料でアップグレードされるため、従業員が個人サブスクリプションを持っていれば別途ライセンスを購入する必要はない。", "isCorrect": false },
      { "letter": "D", "text": "Copilot ProはGitHubとVisual Studioの顧客専用であり、Microsoft 365 Copilotはブラウザに限定され、デスクトップやモバイルアプリには一切表示されない。", "isCorrect": false }
    ],
    "explanation": "正解はAである。Copilot Proは個人を対象とし、主にWebに基づく強力な機能で個人または小規模事業者向けのMicrosoft 365サブスクリプションを拡張する。一方Microsoft 365 Copilotは法人向けSKUであり、Microsoft Graphと深く統合され、管理者による集中管理のもとで組織のセキュリティ・コンプライアンス・管理統制を尊重・拡張するよう設計されている。他の選択肢はガバナンスやGraphとの連携、商用モデルにおける実際の違いを無視し、存在しない自動アップグレード経路を想定し、あるいはCopilot ProをGitHub Copilotと混同している。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 395,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Azure AI Foundryを最もよく表す説明は ______ である。",
    "options": [
      { "letter": "A", "text": "OCRと顔検出のための単一のコンピュータービジョンAPI", "isCorrect": false },
      { "letter": "B", "text": "公開Webページのみを対象にした単純な検索ボックス", "isCorrect": false },
      { "letter": "C", "text": "統合されたAIアプリおよびエージェントのプラットフォーム", "isCorrect": true },
      { "letter": "D", "text": "Azure SQLデータベースへの手動データ入力ツール", "isCorrect": false }
    ],
    "explanation": "正解はCである。Azure AI Foundryは、AIアプリケーションとエージェントを設計・カスタマイズ・管理するための統合プラットフォームであり、モデル、ツール、知識ソース、安全性機能、可観測性を一つにまとめることで、チームが基盤整備をゼロから行わずに試作から本番運用まで進められるようにする。他の選択肢は特定のコンピュータービジョンAPIであるAzure AI Visionの説明に相当するもの、単純な検索UIへの矮小化、あるいは全く無関係な機能の説明である。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 396,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Adventure WorksはすでにMicrosoft 365を幅広く利用している。近い将来、Copilotのようなアシスタントが最も価値を生み出せる領域を特定するよう求められている。現在の課題は次の通り:\n財務部門は、生の数値を経営層向けの説明文に変換するのに毎月何時間も費やしている。\n営業マネージャーは、外部Webサイトから来るリードについて、より高度な予測スコアリングを求めている。\n運用部門は、トラックのリアルタイムルーティングを最適化する高度に専門化した新しい最適化モデルを必要としている。\n人事部門は、求人票の初稿作成やTeamsでの面接メモの要約を安全に行う方法を求めている。\nそのままで、または軽い拡張で使えるCopilot機能に最も合致するニーズの組み合わせはどれか。",
    "options": [
      { "letter": "A", "text": "運用と営業。どちらも高度な予測モデリングを必要とし、Copilot for Microsoft 365は生のテレメトリやリードテーブルから直接モデルを学習できるため。", "isCorrect": false },
      { "letter": "B", "text": "財務と人事。どちらも、Microsoft 365に既に存在するコンテンツを説明文・ドラフト・インサイトへと変換・要約する作業が中心であり、人間が結果を素早く確認できるため。", "isCorrect": true },
      { "letter": "C", "text": "人事と運用。Copilotはルート最適化や人員スケジューリングに最適化されているが、文書中心の作業には向いていないため。", "isCorrect": false },
      { "letter": "D", "text": "営業と財務。Copilotは主に予測やフォーキャスティングといった数値分析に重点を置いており、メール・文書・Teamsの会話を扱うものではないため。", "isCorrect": false }
    ],
    "explanation": "正解はBである。財務部門の説明文作成や人事部門のドラフト作成は、Microsoft 365上に既に存在する文書・メール・スプレッドシート・会議メモといったテキスト中心のコンテンツに根ざしている。Copilotはこうしたエコシステム内の既存コンテンツの要約・ドラフト作成・変換を得意とし、最終的な成果物の責任は人間が担う。他の選択肢はCopilotが得意としないカスタム予測スコアリングやリアルタイム最適化への適合性を過大評価し、あるいはCopilotの中核的な強みが文書・会話・プレゼンテーションを横断した作業にあることを見落としている。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 397,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "グローバルな営業チームは、出張中にMicrosoft 365 Copilotアプリ(Web・モバイル)を使ってアカウント戦略を練りたいと考えている。デバイス間での継続性、ファイルのアップロード、よく使うワークフロー用エージェントへのアクセスを望んでいる。\nCopilotアプリが提供できる内容を最もよく反映した説明はどれか。",
    "options": [
      { "letter": "A", "text": "Copilot Chat Webは管理者向けの管理ポータルに過ぎず、一般ユーザーは各Microsoft 365アプリに移動してプロンプトを送信する必要があり、チャット履歴、共有エージェント、ファイルアップロードは使用できない。", "isCorrect": false },
      { "letter": "B", "text": "Web版またはモバイル版のCopilotアプリから、ユーザーはデバイス間で一つのチャットを継続し、ファイルをアップロードし、エージェントを使用し、コンテキストに応じて作業が必要な場合はMicrosoft 365アプリを開くことができる。", "isCorrect": true },
      { "letter": "C", "text": "モバイル版のCopilot体験は読み取り専用の要約に限定されており、新規コンテンツの作成、エージェントの実行、Microsoft Entra IDで保護された業務データへのアクセスはできない。", "isCorrect": false },
      { "letter": "D", "text": "Web版のCopilot Chatは、組織全体の知識アシスタントとして設計されているため、権限にかかわらずテナント内のすべてのファイルにデフォルトでアクセスできる。", "isCorrect": false }
    ],
    "explanation": "正解はBである。Microsoft 365 Copilotアプリ(Copilot Chat)は、デバイスをまたいでチャットを継続でき、ファイルのアップロードや操作、エージェントの呼び出しができるクロスデバイス体験を提供する。そこから、Word、Excel、Teamsといったアプリを開き、より豊富なアプリ内コンテキストで作業を続けることもできる。他の選択肢はCopilot Chatが履歴やファイル操作、エージェントサポートを備えた本格的なチャット体験であることを過小評価し、モバイルクライアントの作成・操作機能を誤って限定し、あるいは既存のアクセス制御を尊重する権限トリミングの仕組みを無視している。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 398,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam Legalは、低~中リスクのベンダー契約の契約審査を大量に処理している。現在、若手弁護士は:\n1契約あたり30~40ページを読み込み、主要条項(解約、データ取り扱い、責任上限)を抽出する。\nリスク要約と事業部門への推奨対応を起草する。\n約20%の契約のみを上級顧問にエスカレーションする。\n法務責任者(GC)は生成AIを活用したいが、非標準的な事項については上級弁護士の承認を必須としたいと考えている。この制約を守りながら、拡張性と自動化を最もよく活かすアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "生成モデルを使って契約をエンドツーエンドで自動的に承認・拒否し、モデルの信頼度スコアがしきい値を下回った場合にのみ上級顧問に通知する。", "isCorrect": false },
      { "letter": "B", "text": "契約を事前に要約し、標準プレイブックに照らしてリスクの高い条項を強調し、簡潔なリスクメモを作成する生成AIソリューションを導入し、人間の弁護士がレビューとエスカレーションの判断を行う。", "isCorrect": true },
      { "letter": "C", "text": "現行プロセスを、特定の禁止フレーズの有無をチェックするルールエンジンに置き換え、該当フレーズがない契約は自動承認し、弁護士はエッジケースのみを確認する。", "isCorrect": false },
      { "letter": "D", "text": "契約業務への生成AI利用を禁止し、マーケティング文章作成にのみ使用する。法務上の意思決定は本質的にスケールできず、AIによる自動化の恩恵を受けられないという前提に立つ。", "isCorrect": false }
    ],
    "explanation": "正解はBである。生成AIは、非構造化テキストに対するパターンベースの作業—要約、プレイブックに基づく条項比較、メモのドラフト作成—を拡張するのに適しており、最終的な意思決定は弁護士に残すことができる。これにより最終的なリスク判断や責任をモデルに委ねることなく、スループットと一貫性を向上させられる。他の選択肢はモデルの信頼度スコアに基づく自動承認・拒否への過度な委任でGCが求める人間の承認要件と矛盾し、生成AIを使わない脆弱な禁止フレーズ方式に留まり、あるいはAIが法務業務に貢献できないという誤った前提に立っている。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 399,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある戦略チームがMicrosoft 365 CopilotのResearcherエージェントとAnalystエージェントを試験導入している:\n「顧客の解約パターンは業界ベンチマークと比べてどう変化しており、どのような打ち手が考えられるか」といった複雑な質問に答える必要がある。\n取引履歴と解約フラグに関する大規模で整理されていないExcelおよびCSVデータセットに加え、社内外の調査レポートへのアクセスがある。\n説明的な解説と、手順が透明な定量分析の両方を求めている。\nResearcherとAnalystをどのように使い分けるべきか。",
    "options": [
      { "letter": "A", "text": "予測を必要とするクリーンなExcelデータセットがある場合はResearcherを使い、社内文書と公開Webを横断した文献レビューと統合が必要な場合はAnalystを使う。", "isCorrect": false },
      { "letter": "B", "text": "カジュアルなメールや短いチャット返信の作成にはResearcherを使い、Word文書やPowerPointスライドを上級層向けに要約する際は常にAnalystを使う。", "isCorrect": false },
      { "letter": "C", "text": "業務データとWebソースを横断する複数ステップの情報収集を取りまとめるにはResearcherを使い、構造化ファイルに対するより深いデータ分析、コードに基づく推論、可視化が必要な場合はAnalystを使う。", "isCorrect": true },
      { "letter": "D", "text": "Researcher、Analystのいずれも業務コンテンツには使わない方がよい。両者とも権限を強制せず、アクセス制御にかかわらずテナント全体から情報を表示してしまうため。", "isCorrect": false }
    ],
    "explanation": "正解はCである。Researcherは複雑な複数ステップの調査に最適化されており、業務コンテンツとWebの両方から情報を取得・整理する。Analystはデータ分析に最適化されており、構造化ファイルに対してコードに基づく推論を行い、チャート・表・モデルを構築し、その手順を提示することでアナリストが確認・修正できるようにする。両者を組み合わせることで、説明的な調査と定量分析の両方をカバーできる。他の選択肢は両エージェントの強みを取り違え、汎用的な文章作成ツールに矮小化し、あるいは両エージェントがMicrosoft 365 Copilotと同じID・アクセスモデルの中で動作することを無視している。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 400,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam Appliancesはグローバルなサポートセンターを運営している。次のことを望んでいる:\n長い通話の音声トランスクリプトを英語のケースノートに自動要約する。\nSharePoint上の既存のナレッジベース記事を使って多言語のメール返信ドラフトを生成する。\nまずはローコードの設定から始め、後でAPIによる統合を深める選択肢を残す。\nすでにメールとコラボレーションにMicrosoft 365を利用しており、社内のデータサイエンス人材は限られている。カスタムエンジニアリングの負担を最小限に抑えつつニーズに最も合うアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "Kubernetes上でホストするオープンソースLLMを使ったカスタムのマイクロサービスアーキテクチャを構築し、エージェント用の独自フロントエンドと、トランスクリプト用の別のETLプロセスを用意する。", "isCorrect": false },
      { "letter": "B", "text": "過去のトランスクリプトでファインチューニングした大規模モデルをREST APIとして公開する完全カスタムのAzure OpenAIソリューションを構築し、サポートチームは新しい独自アプリケーションへ切り替える必要がある。", "isCorrect": false },
      { "letter": "C", "text": "Azure Machine Learningで従来型のテキスト分類モデルを学習し、通話をトピックごとにタグ付けして正しいキューに振り分けるが、生成的な要約は行わない。", "isCorrect": false },
      { "letter": "D", "text": "Dynamics 365 Customer Serviceなど、Copilot機能を統合したMicrosoftの第一party製サポートソリューションを使い、既存のナレッジソースとMicrosoft 365コンテンツからやり取りの要約と返信案を生成する。", "isCorrect": true }
    ],
    "explanation": "正解はDである。Copilot機能を統合した第一party製のカスタマーサービスソリューションは、既存のナレッジを取り込み、要約や返信案といった生成機能を標準で提供できる。ローコードでの期待に合致し、既存のMicrosoft 365への投資を活かしつつ、後からAPIによる拡張を通じてより深い統合も可能である。他の選択肢は、ビジネス価値が得られる前に大規模なDevOps・セキュリティ・MLOpsの作業を必要とするもの、カスタマイズとファインチューニングに過度に最適化し独自アプリへの移行を強いるもの、あるいは生成要件にまったく対応しない分類のみのアプローチであり、いずれも限られたデータサイエンス・エンジニアリング人材と矛盾する。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 401,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksは、営業担当者が顧客との打ち合わせに備えるのを助ける社内の「ディールコーチ」を構築している。「この商談のトークポイントを教えて」といった現在のプロンプトは結果の品質が一貫しない:ときにモデルがCRMのメモを無視し、ときに存在しない顧客の優先事項を創作してしまう。モデルを変更したり新しいデータソースを統合したりせずに導入できるプロンプトエンジニアリング技法を提案する必要がある。\n最も適切なアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "DevOpsチームに、プロンプトの書き方を変えずに、モデルの最大コンテキスト長とGPUクォータを増やして「より多くの容量を持たせる」よう指示する。", "isCorrect": false },
      { "letter": "B", "text": "営業担当者が目的、顧客コンテキスト、利用可能な元のメモ、望む出力形式を明示し、さらに類似の商談に対する良い回答例を1つ添える構造化されたプロンプトパターンを導入する。", "isCorrect": true },
      { "letter": "C", "text": "LLMを完全に廃止し、従来のキーワード検索に置き換えて、モデルがCRMメモから正確なテキストのみを取得できるようにし、プロンプト技法が不要になるようにする。", "isCorrect": false },
      { "letter": "D", "text": "営業担当者に各プロンプトを3回実行させ、最も良い回答を手動で選ばせる。これにより多様性が増し、正式なプロンプト構造が不要になる。", "isCorrect": false }
    ],
    "explanation": "正解はBである。目的・コンテキスト・ソース・期待値を含む一貫したプロンプトフレームワークの使用、CRMメモへの明示的な参照、良い回答例の提示といった技法は、典型的なプロンプトエンジニアリングのパターンであり、基盤となるモデルやインフラを変更せずに、作り話(ハルシネーション)を大幅に減らし、根拠づけを改善できる。他の選択肢は容量や設定を調整するだけで曖昧なプロンプトという核心的な問題に対応していないもの、生成能力を放棄し検索のみに戻すもの、あるいは非効率で体系的でない手動選別であり、いずれもハルシネーションの削減には寄与しない。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 402,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam Supportは、Azureに保存された何千件ものPDFマニュアルとトラブルシューティングガイドに基づいて、複雑なハードウェア機器に関する「使い方」の質問に答える社内アシスタントを望んでいる。現段階ではベースモデルの再学習やファインチューニングは行いたくないが、最新のマニュアルを反映した回答を得たいと考えている。\nRAGベースの設計がこの要件をどのように満たすかを最もよく説明しているのはどれか。",
    "options": [
      { "letter": "A", "text": "ユーザーの質問をまず検索インデックスに送り、最も関連性の高い取得コンテンツをプロンプトに注入することで、モデルがそのデータに基づいて回答を根拠づけられるようにする。", "isCorrect": true },
      { "letter": "B", "text": "すべての社内コンテンツを対象に、全コーパスのファインチューニングによって毎晩言語モデルを再学習し、以前の重みを置き換えることで、別の検索インデックスやプロンプト設計を不要にする。", "isCorrect": false },
      { "letter": "C", "text": "モデルにソース文書からの逐語的な引用のみで回答させ、ハルシネーションを完全に避けるために生成能力を無効化する。", "isCorrect": false },
      { "letter": "D", "text": "ユーザーの質問を大きなグループにまとめてバッチ処理し、モデルが並行して処理できるようにしてコストを削減するが、推論時の外部データ利用は不可にする。", "isCorrect": false }
    ],
    "explanation": "正解はAである。RAGパターンはベースモデルをそのまま維持し、クエリ時に関連コンテンツを取得してプロンプトに追加情報として加える。これにより、ファインチューニングや毎晩の再学習を必要とせずに、モデルは最新のマニュアルに根拠づけられた自然な回答を生成できる。他の選択肢は要望とは正反対の継続的なファインチューニングを説明するもの、生成的な側面を完全に取り除き取得コンテンツで生成を補強するというRAGの本質に反するもの、あるいは推論時の外部データ利用を明確に排除するものであり、いずれもRAGの核心的な目的を損なっている。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 403,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、中小企業向けに信用商品を推奨するモデルを試験導入している。学習データはほぼ1つの地域、主にテック系スタートアップから得られており、レガシーな保持規則により多くの謝絶案件が欠落している。リスク部門は、モデルの出力が他の地域・業種に一般化しない可能性を懸念している。\nこのデータプロファイルが根本的なリスクである理由を最もよく説明しているのはどれか。",
    "options": [
      { "letter": "A", "text": "質が高く代表性のあるデータはノイズや構造的バイアスを減らすため、モデルの振る舞いは過去のデータの偏りよりも実際の母集団や利用ケースをよく反映するようになる。", "isCorrect": true },
      { "letter": "B", "text": "十分なデータ量があれば、データの質や代表性はもはや重要ではない。現代の大規模モデルはノイズの多い、または偏った入力を自動的に補正するからである。", "isCorrect": false },
      { "letter": "C", "text": "データ品質はモデル評価においてのみ重要であり、学習には関係がない。テストセットがクリーンで代表性があれば、乱雑なログで学習しても問題ない。", "isCorrect": false },
      { "letter": "D", "text": "狭く古いデータであっても、最も早く収集できるデータを使う方が好ましい。広範で多様なデータセットは通常、本番環境でモデルを不安定にするからである。", "isCorrect": false }
    ],
    "explanation": "正解はAである。このモデルは地理的・業種的に狭いデータで学習され、重要な事例(謝絶案件)を欠いている。これは質・代表性の両面を損ない、モデルが過去の選別バイアスを学習し、異なる顧客属性に対して予測不能な振る舞いをする可能性が高く、規制対象の信用判断では特に問題となる。他の選択肢はデータ量が質と網羅性の代替になるという誤った前提に立ち、学習データが乱雑でバイアスを含んでいればモデルはその傾向を学習するという現実を無視し、あるいは「最も早く収集できる」ことを安全で一般化可能、公平なAIの振る舞いの代理指標として据えている。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 404,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoは、顧客チケットの要約、返信のドラフト作成、契約条件の検索ができる社内AIアシスタントを構築した。これはサポート担当者が使うWebアプリとして公開され、バックエンドAPIを呼び出し、そのAPIが複数のデータソースにアクセスする。CISOは、アプリケーションセキュリティ、データセキュリティ、認証をまとめて強化するセキュリティ改善策を提案するよう求めている。\n3つすべてを最も包括的に前進させるアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "Webアプリへの匿名アクセスを許可する一方、APIを特定のIPレンジに限定し、社内ネットワークからのトラフィックのみがモデルエンドポイントに到達できるようにする。", "isCorrect": false },
      { "letter": "B", "text": "担当者には条件付きアクセスで保護された強力なIDでサインインさせ、WebアプリがバックエンドAPIを呼び出す際にはデータストアへの最小権限アクセスを持つマネージドIDを使用させ、すべてのAI呼び出しとデータアクセスに対して転送中の暗号化とログ記録を強制する。", "isCorrect": true },
      { "letter": "C", "text": "学習データの保管時暗号化のみに注力する。推論トラフィックとユーザーIDは一時的なものなのでデフォルト設定に依存してよい。", "isCorrect": false },
      { "letter": "D", "text": "すべての担当者に対して単一のAPIキーをWebアプリにハードコードし、キーを1回ローテーションするだけで認証とデータアクセスの両方を最小限の手間で保護できるようにする。", "isCorrect": false }
    ],
    "explanation": "正解はBである。条件付きアクセスを伴う強力なユーザー認証はアプリケーション層を保護し、下層のデータソースへの最小権限アクセスを持つマネージドIDの使用はデータセキュリティを強制し、トラフィックの暗号化とAI呼び出しのログ記録は多層防御と監査可能性をもたらす。このアプローチはアプリケーションセキュリティ、データセキュリティ、アイデンティティを一貫した管理策群として結び付けている。他の選択肢はネットワークの場所を主な制御手段とし匿名ユーザーを許可してID・権限・監査に穴を残すもの、保管時データのみに焦点を当て誰がリアルタイムでアクセスできるかを無視するもの、あるいは共有キーの背後にアクセスを集中させユーザー単位の責任追跡を破壊するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 405,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織はMicrosoft Copilotの標準化を進めている。一部のユーザーにはMicrosoft 365 Copilotのライセンスを付与し、その他はCopilotアプリ(Web・モバイルのCopilot Chat)のみを利用する。経営層はどちらをいつ使うべきか混乱している。\nこれらのバージョンの位置づけを最もよく説明するガイダンスはどれか。",
    "options": [
      { "letter": "A", "text": "アプリ内でMicrosoft Graphに基づく支援を受けたい場合はMicrosoft 365 Copilotを使い、文書コンテキストの外でWebに基づく回答や共有エージェントを使いたい場合はCopilot Chatを使う。", "isCorrect": true },
      { "letter": "B", "text": "無料のWeb版Copilotだけを使えばよい。Microsoft Graphへのフルアクセス、コンプライアンス制御、テナント全体の管理機能を含むすべてのエンタープライズ機能を既に備えているため、有料版の価値はほとんどない。", "isCorrect": false },
      { "letter": "C", "text": "Windows上のCopilotにすべてを標準化する。ライセンスやデバイスにかかわらず、他のどのCopilotにあるすべての機能も自動的に提供されるからである。", "isCorrect": false },
      { "letter": "D", "text": "GitHub Copilotを一般のオフィスワーカーの主要アシスタントとして展開する。文書・チャット・会議との統合はMicrosoft 365 Copilotと同じであり、ライセンスがより簡単だからである。", "isCorrect": false }
    ],
    "explanation": "正解はAである。Microsoft 365 Copilotは、Word、Excel、PowerPoint、Outlook、Teamsといったアプリ内で動作するよう設計されており、Microsoft Graphを通じて業務データに根拠づけられ、組織の統制のもとで管理される。一方Copilotアプリ(Copilot Chat)は、主にWebに基づくアシスタントとしてスタンドアロンのチャット画面で動作し、単一の文書に限定されないより自由なタスクのためにエージェントなどの機能を追加できる。他の選択肢は無料またはアプリのみの体験を過大評価するもの、Windows上の画面がすべてのCopilot SKUの機能を自動的に含むという誤った前提に立つもの、あるいはコードに最適化されたGitHub Copilotと生産性アプリに統合されたMicrosoft 365 Copilotを混同するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 406,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるプログラムマネージャーは、Word、Excel、PowerPoint、Outlook、Teamsで「Copilotの挙動が異なる」理由を尋ねている。彼らは、あるアプリでプロンプトの使い方を学べば、そのプロンプトはどこでも同じように機能すると思い込んでいる。話を過度に複雑にせずにこの誤解を訂正する必要がある。\n最も正確な説明はどれか。",
    "options": [
      { "letter": "A", "text": "Excelでは、ユーザーデータを含むワークブックを編集している間に、Copilotがテナント全体のセキュリティ設定やライセンス割り当てを直接変更できる。", "isCorrect": false },
      { "letter": "B", "text": "Teamsでは、Copilotはライブ会議中のメモ取りしかできず、チャット、チャネル、アップロードされた文書を事後に要約することはできない。", "isCorrect": false },
      { "letter": "C", "text": "Copilotは、Wordの文書、Teamsの会議、Outlookのメールボックスなど、現在使用しているアプリのコンテキストを利用して、その業務コンテンツのドラフト作成・要約・変換を行う。", "isCorrect": true },
      { "letter": "D", "text": "Copilotはすべてのアプリで全く同じに動作する。Outlookでのメールの書き換え方を理解すれば、同じプロンプトでExcelの数式やPowerPointのレイアウトでも同じ操作ができる。", "isCorrect": false }
    ],
    "explanation": "正解はCである。Copilotは各アプリの対象物に深く統合されている:Word文書、PowerPointのデッキ、Excelワークブック、Outlookのメールボックス、Teamsの会議やチャット。すべてに同一のコマンド体系を提供するのではなく、会議の要約、メールの起草、文書の再構成、表の分析など、そのコンテキストに応じて挙動を調整する。他の選択肢はExcel内でテナント横断の管理権限があるかのように誤って説明するもの、会議後やチャット後の機能を無視するもの、あるいはOutlookで機能するプロンプトがExcelやPowerPointの挙動に1対1で対応するという過度な単純化である。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 407,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある企業では、さまざまな部門で多数のAI実験が進行している。一部はMicrosoft 365 Copilotを、一部はAzure AIを、その他はサードパーティツールを使用している。取締役会はAIのイノベーションを継続したいと望む一方で、ポートフォリオ全体にわたる「明確なガードレールとアカウンタビリティ」を求めている。\nこの要件に最も合致するガバナンスアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "各部門が独自のAIポリシーを作成し、独立してプロジェクトを承認できるようにし、ガバナンスを軽量に保って実験のスピードを落とさないようにする。", "isCorrect": false },
      { "letter": "B", "text": "全社員が署名する網羅的な一度限りのポリシー文書が作成されるまですべてのAI業務を停止し、その文書が将来のすべてのAIシナリオをカバーすると想定する。", "isCorrect": false },
      { "letter": "C", "text": "役割、リスクレベル、承認ワークフロー、モニタリングの期待値を定めたAIガバナンスの原則を確立し、既存のリスク・コンプライアンスプロセスに統合する。", "isCorrect": true },
      { "letter": "D", "text": "ガバナンスを購買の意思決定のみに限定し、大手ベンダーからツールを購入した後はデフォルト設定がすべての業務利用に十分であると想定する。", "isCorrect": false }
    ],
    "explanation": "正解はCである。効果的なAIガバナンスは、リスクを管理するための再現可能な方法を作り出す:明確なオーナーシップ、ユースケースごとのリスクレベル、文書化・テスト・モニタリングに関する期待値、既存のリスク・コンプライアンス構造との整合である。これにより、無制限の実験でも完全な停止でもなく、制御された形でのイノベーションが可能になる。他の選択肢はガバナンスを分断し横断的なリスクの把握を困難にするもの、ポリシーを静的な成果物として過度に重視するもの、あるいはガバナンスを調達だけに狭めベンダーのデフォルト設定で十分だと想定するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 408,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "大手小売業者は、製品説明文とカスタマーサービスの返信を提案する生成AIアシスタントを使用している。1か月後、リスク部門は次のことに気づいた:一部の説明文が存在しない製品機能に言及している、返金に関する案内がポリシーと矛盾する場合がある、サイズに関する返信が地域によって微妙に異なり、特定の層にはより慎重な表現が使われている。\nAIトランスフォーメーションリードとして、経営委員会にこの主要なリスクプロファイルをどう説明すべきか。",
    "options": [
      { "letter": "A", "text": "主なリスクはアシスタントが時々回答を拒否することであり、「常に自信を持って回答する」ようプロンプトすれば解決し、顧客が回答を得られないことがなくなる。", "isCorrect": false },
      { "letter": "B", "text": "リスクはたまの誤字や書式エラーに限られる。言語は一般的に流暢であるため、顧客からの苦情がない限り、業務担当者はコンテンツが正確であると想定してよい。", "isCorrect": false },
      { "letter": "C", "text": "アシスタントは一見妥当だが誤った事実を作り出す(ハルシネーション)ことがあり、顧客層によって挙動が不均一になることがある。したがって信頼性とバイアスは、評価、管理策、インパクトの大きいワークフローにおける人間のレビューを必要とする構造的なリスクとして扱うべきである。", "isCorrect": true },
      { "letter": "D", "text": "唯一の実質的なリスクはAPI利用増加によるインフラコストの増加であり、モデルに「会社の方針に厳密に従う」よう指示していれば、コンテンツ品質の問題は軽微で無視できる。", "isCorrect": false }
    ],
    "explanation": "正解はCである。生成モデルは流暢で自信に満ちたテキストを生成できる一方で、作り話の詳細(ハルシネーション)を含むことがあり、地域や属性によって異なる挙動を示すことがあるため、信頼性とバイアスのリスクが生じる。これらは例外的な事象ではなく確率的モデルに内在する特性であり、特に返金、製品の主張、顧客層間の公平性が問われる場面では、体系的な評価・ポリシー・人間による監視が必要となる。他の選択肢は拒否を核心的なリスクと取り違えるもの、流暢さと正確さを同一視するもの、あるいはコンテンツリスクを軽視しコストに過度に注目するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 409,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Tradersは、複雑な保険契約の要約と、仲介業者向けの補償範囲説明の初稿作成を保険引受担当者が行えるよう支援する生成AIを試験導入している。チームは選択肢を評価している:強力なプロンプトエンジニアリングと検索を備えたベースLLMを使い続ける、過去の契約書や仲介業者とのメールでファウンデーションモデルをファインチューニングする、ゼロから新しいモデルを学習する、のいずれかである。\nこの文脈で事前学習済みモデルのファインチューニングの役割を最もよく説明しているのはどれか。",
    "options": [
      { "letter": "A", "text": "ファインチューニングは、既存の事前学習済みモデルの重みをドメイン特有の例に基づいて少しずつ調整し、用語、文体、制約といったパターンを内部化させるものであり、プロンプトと検索だけでは信頼できる準拠的・ブランドに合った出力が得られない場合に有効である。", "isCorrect": true },
      { "letter": "B", "text": "ファインチューニングとは、元の事前学習済みの重みを捨て、Tailwindの独自データのみを使ってランダム初期化から完全に再学習することを意味する。", "isCorrect": false },
      { "letter": "C", "text": "ファインチューニング済みモデルは、そのドメイン内のすべてのタスクにおいて非ファインチューニングモデルを常に上回るため、ファインチューニングが完了すれば評価やA/Bテストを省略できる。", "isCorrect": false },
      { "letter": "D", "text": "ファインチューニングは、単に最も頻度の高いプロンプトと回答をアプリケーション層にキャッシュするだけで、モデルの挙動やパラメータには何の変化も与えない。", "isCorrect": false }
    ],
    "explanation": "正解はAである。ファインチューニングは、強力な事前学習済みファウンデーションモデルの上に成り立ち、ドメインの例を使って重みの一部を更新する。これにより、組織特有の語調・形式・制約をモデルの挙動に直接組み込むことができ、プロンプトエンジニアリングと検索だけでは引受担当者向けのコミュニケーションのようなクリティカルな出力にばらつきや準拠性のギャップが残る場合に有効である。他の選択肢はゼロからの学習を説明するもの、特定タスクでの性能向上がすべてのタスクでの優位性を保証するという過大な主張、あるいはアプリケーション層のキャッシュとモデル適応を混同するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 410,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある地域の物流会社は4つの自動化構想を検討している:\nセンサーデータに基づく予知保全。\n1キロメートルあたりの固定料率に基づく自動請求。\n標準的な配送状況更新を顧客にメールする夜間バッチジョブ。\n禁輸対象国への出荷を阻止するルールベースのチェック。\n単純なルールやスクリプトではなく、特に機械学習を優先すべき構想はどれか。\nMLが明確に価値を加える状況に最も合うものはどれか。",
    "options": [
      { "letter": "A", "text": "距離と料率表から請求額を計算するためにMLを使い、財務部門がスプレッドシートの数式を保守しなくて済むようにする。", "isCorrect": false },
      { "letter": "B", "text": "どの顧客が配送状況メールを開く可能性が高いかをMLで予測し、そうした顧客にはより多くのリマインダーを自動送信できるようにする。", "isCorrect": false },
      { "letter": "C", "text": "過去の故障履歴とIoTテレメトリから車両部品の故障をMLモデルで予測し、トラックが路上で故障する前に保守を計画できるようにする。", "isCorrect": true },
      { "letter": "D", "text": "コンプライアンス部門が作成した静的なリストを使って、すべての配送先を単一の「許可/禁止」ラベルにマッピングすることでMLに禁輸規則を強制させる。", "isCorrect": false }
    ],
    "explanation": "正解はCである。ノイズの多い多変量のセンサー・保守データから故障を予測することは典型的なMLシナリオである。パターンが複雑で時間とともに変化し、静的なルールでは容易に捉えられない。モデルはテレメトリ、使用状況、故障イベントの関係を推論でき、稼働率の向上と計画外停止の削減につながる。他の選択肢は決定論的な処理を不必要にML化するもの、ビジネス価値が低く単純なヒューリスティクスで対応できるもの、あるいは静的なルールや参照データの方が透明性・監査性に優れる単純な照合処理である。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 411,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある企業は、パイロットを超えてAI利用を拡大するようアドバイスを受け、AIチャンピオンプログラムの創設を検討している。経営陣はプログラムの形を議論している。\n効果的なAIチャンピオンプログラムの運営方法を最もよく反映した設計はどれか。",
    "options": [
      { "letter": "A", "text": "ITに数名の管理者を「チャンピオン」として指名させ、主な業務をアクセス申請の承認とし、チケット対応に専念できるよう、コーチングやピア活動の時間は与えない。", "isCorrect": false },
      { "letter": "B", "text": "上層部からのメッセージ発信のために上級役員だけをチャンピオンとして選び、その関与はAIの重要性について時折ビデオメッセージを録音することに限定する。", "isCorrect": false },
      { "letter": "C", "text": "チャンピオンプログラム全体をベンダーのカスタマーサクセスチームに完全委託し、ウェビナーを実施してもらうが、組織の文化・ポリシー・具体的なユースケースについての知見は持たせない。", "isCorrect": false },
      { "letter": "D", "text": "各事業部門からボランティアのチャンピオンを募り、研修・時間・コミュニティによる支援を与え、利用を実演し、同僚を指導し、中央の導入・ガバナンスチームへインサイトをフィードバックできるようにする。", "isCorrect": true }
    ],
    "explanation": "正解はDである。強力なチャンピオンは業務の現場に根付き、日々の仕事に近い存在である。研修を受け、評価され、他者を支援する時間を明確に与えられ、中央の導入・ガバナンス体制に結び付けられることでフィードバックを吸い上げ、良い実践を広げることができる。他の選択肢はチャンピオンの役割を管理タスクに限定しコーチングの時間を与えないもの、上層部への影響力だけでピアサポートを欠くもの、あるいは組織外の人物に委託し現地の文化で信頼性を持って利用を実演できないものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 412,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織は、各ユーザーの会議、未読メール、共有ファイル、Vivaのインサイト、Teamsのチャットを一つの画面に表示する社内「ワークハブ」を構築しようとしている。CTOは、Microsoft Graphが単に「もう一つのデータベース」なのか、それとも別の何かなのかを尋ねている。\nMicrosoft Graphの使い方を最もよく説明しているのはどれか。",
    "options": [
      { "letter": "A", "text": "Microsoft Graphをすべてのコンテンツをコピーする別個のデータウェアハウスとして扱い、APIを呼び出したりユーザーごとの権限を尊重したりせずに、そのウェアハウスをクエリする。", "isCorrect": false },
      { "letter": "B", "text": "Microsoft Graphを、Microsoft 365や関連サービスの業務データとインサイトを公開する統合APIとして使用し、既存のID、権限、コンプライアンスポリシーを尊重する。", "isCorrect": true },
      { "letter": "C", "text": "Microsoft Graphをカスタムテーブルを定義するためのスキーマレジストリとしてのみ使用する。メール、ファイル、チャット、その他のユーザーデータにはアクセスできない。", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Graphはテスト用の合成データ生成のみに依拠する。本番アプリはこれを避け、各製品のデータベースにサービスアカウントで直接接続すべきである。", "isCorrect": false }
    ],
    "explanation": "正解はBである。Microsoft Graphは、Microsoft 365、Microsoft Entra、関連サービス全体にわたる統合APIサーフェスである。メール、カレンダー、ファイル、チャット、ユーザー、インサイトといった業務上の対象物を、すべてをコピーして別のストアに入れたり各製品のAPIに個別にアクセスしたりするのではなく、一貫した権限トリミング済みのエンドポイントを通じて照会・操作できる。他の選択肢はGraphを自分でデータを投入するウェアハウスと誤って説明するもの、Graphの範囲を過小評価するもの、あるいは本番環境でGraphを避けるよう逆の提案をするものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 413,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "多国籍の製造業者が複数のベンダーからAIアシスタントを評価している。現在、各部門はすでにMicrosoft 365、Entra ID、Defenderに依存している。CISOは生産性の向上を望む一方で、次のことを求めている:\n一元化されたIDとアクセス制御\n一貫したデータ損失防止とコンプライアンス\nアプリやカスタムソリューション全体にわたるAI活動の監査可能なログ\nこれらの目標を満たすために統合されたMicrosoft AIを最もよく活用するアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "各部門が迅速に実験できるよう部門ごとに別々のAIツールを選び、リスクはローカルで管理されることを受け入れ、導入が安定するまで管理策の導入を後回しにする。", "isCorrect": false },
      { "letter": "B", "text": "セキュリティとコンプライアンスの境界外にあっても、迅速な生産性向上をもたらす限り、各ユースケースに最も低コストのAIサービスを優先する。", "isCorrect": false },
      { "letter": "C", "text": "各チームが独自のAIアカウントを持ち込み、利用状況を単一のダッシュボードに集約し、安全性とガバナンスの管理はすべてベンダーに委ねる。", "isCorrect": false },
      { "letter": "D", "text": "ID、権限、DLP、ログ、責任あるAIの管理策が、Copilot、アプリ、カスタムソリューション全体で一貫して適用される統合Microsoft AIスタックを優先する。", "isCorrect": true }
    ],
    "explanation": "正解はDである。Microsoftの統合AIスタック(Microsoft 365 Copilot、Dynamics 365 Copilot、Azure AI、Copilot Studio)を使用することで、既に利用しているEntra、Purview、Defender、中央ログといった同じID、セキュリティ、コンプライアンス、責任あるAIの管理策にすべてを結び付けられる。この整合性が、エンタープライズ規模での生産性向上とリスク低減を同時に可能にする。他の選択肢は実験のスピードを優先しガバナンスを分断するもの、セキュリティとコンプライアンスを価格と引き換えにするもの、あるいはベンダーだけがガバナンスを担ってくれると想定するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 414,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある小売業者向けのAIロードマップを設計している:\nマーケティング部門は、既存のキャンペーン資産をチャネル別の新しいコピーに変換する支援を望んでいる。\n営業部門は、商談管理とフォローアップのためのCRM内のガイド付きワークフローを望んでいる。\nデジタル部門は、公開Webサイトとモバイルアプリに組み込むカスタムAI搭載の商品検索機能を望んでいる。\nMicrosoftのAIアプリとサービスへの最も適切なマッピングはどれか。",
    "options": [
      { "letter": "A", "text": "既存のキャンペーンからマーケティングコピーを生成するにはMicrosoft 365 Copilotを使い、ガイド付きの営業プロセスにはDynamics 365 Copilotを使い、チャネル特有の体験に向けてカスタムモデルやAPIが必要な場合はAzure AIサービスを使う。", "isCorrect": true },
      { "letter": "B", "text": "リアルタイムの在庫最適化やコンピュータービジョンによる品質チェックを含むすべてのプロセスにMicrosoft 365 Copilotだけを使う。これは常に他のどのAIサービスの必要性にも置き換わり、ドメイン固有モデルの構築や統合を一切必要としないからである。", "isCorrect": false },
      { "letter": "C", "text": "エンドユーザーの生産性、CRMワークフロー、HRセルフサービスを含むすべてにAzure OpenAI Serviceを標準採用し、混乱を避けるためにすべてのMicrosoftアプリのCopilotを無効化する。", "isCorrect": false },
      { "letter": "D", "text": "Microsoft Copilot Studioは低価値のシナリオ専用に留め、カスタマーサービスや人事のような、機密性の高いポリシーを含むワークロードをAIから外す。", "isCorrect": false }
    ],
    "explanation": "正解はAである。Microsoft 365 Copilotは既存の文書やコミュニケーションに根拠づけたコンテンツ生成・変換に強みがある。Dynamics 365 CopilotはCRM/ERP内の営業・サービス・業務ワークフロー向けに設計されている。Azure AI(Azure AI FoundryやAzure AIサービスを含む)は、カタログやチャネルに合わせた商品検索のような、カスタムのWeb・モバイル体験を作るためのプログラム可能な構成要素を提供する。他の選択肢はMicrosoft 365 Copilotが対応できる範囲を過大評価するもの、アプリ内の深い価値を単一エンドポイントに通すことで放棄するもの、あるいはCopilot Studioや広義のAIが高価値なワークフローに何ができるかを過小評価するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 415,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織には:\nGitHubとVisual Studioを使う開発者\nMicrosoft 365を使う知識労働者\n主にブラウザとモバイルを使う経営層\nがいる。CIOは「全員向けに一つのCopilot」を提案している。これがMicrosoftのエコシステム設計の実態と異なる理由を明確にする必要がある。\nこれらのCopilotの違いを最もよく捉えている説明はどれか。",
    "options": [
      { "letter": "A", "text": "Microsoft 365 CopilotはMicrosoft Graphデータを使ってWord、Excel、PowerPoint、Outlook、Teamsなどのアプリ内で動作し、GitHub Copilotは開発者ツール内でコードに特化し、Copilotアプリはライセンスに応じてWebまたは業務コンテンツを利用できるスタンドアロンのチャット画面である。", "isCorrect": false },
      { "letter": "B", "text": "Microsoft 365 CopilotとGitHub Copilotは全く同じ機能を共有しており、両者の唯一の違いはユーザーインターフェースに表示される名前だけである。", "isCorrect": false },
      { "letter": "C", "text": "GitHub Copilotは主にIDE内でのコード作成・リファクタリングのためのものであり、Microsoft 365 Copilotは文書・メール・会議に根拠づけられた生産性シナリオのためのものであり、Copilotアプリはこれらの体験へのクロスデバイスなチャット入口を提供する。", "isCorrect": true },
      { "letter": "D", "text": "Copilotアプリ、Microsoft 365 Copilot、GitHub CopilotはすべてWeb専用のツールであり、デスクトップアプリやモバイルデバイスと統合できず、組織データを根拠づけに利用することもない。", "isCorrect": false }
    ],
    "explanation": "正解はCである。GitHub Copilotは開発者を明確な対象とし、IDEに統合されてコードの作成・リファクタリングを支援する。Microsoft 365 Copilotは、Word、Excel、PowerPoint、Outlook、Teamsといったアプリ内でのナレッジワークに重点を置き、Microsoft Graphを通じて組織コンテンツに根拠づけられる。Copilotアプリは、特にWebとモバイルにおいて、これらの体験にアクセスするための共通のチャット画面を提供し、アプリ内Copilotを置き換えるのではなく「入口」として機能する。他の選択肢はCopilotアプリとフルのMicrosoft 365 Copilot体験の違いを曖昧にするもの、全く異なる対象範囲を無視するもの、あるいは統合とデータ根拠づけの両面で実態を誤って説明するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 416,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織は、人事ポリシー向け、ITヘルプデスク向け、外部Webサイト上のパートナー向けFAQ向けの社内エージェントを一組構築する予定である。事業部門に近いメーカーがこれらのエージェントを構築・発展させ、ITがコネクタとセキュリティを管理する体制を望んでいる。\nこの設計の中でMicrosoft Copilot Studioをどのように位置づけるべきか。",
    "options": [
      { "letter": "A", "text": "Copilot Studioは、Microsoft 365でCopilotがどのように使われているかを管理者が確認できる読み取り専用のダッシュボードであり、エージェントの構築や変更には使用できない。", "isCorrect": false },
      { "letter": "B", "text": "Copilot Studioは、WordやExcelでCopilotとチャットしたいすべてのユーザーに必須であり、これらのアプリでCopilotボタンを見たり使ったりする前に、各デバイスにローカルインストールする必要がある。", "isCorrect": false },
      { "letter": "C", "text": "Copilot Studioは組織内のすべてのローコードツールを置き換えるため、有効化した後はPower Apps、Power Automate、カスタムAPIを廃止すべきである。", "isCorrect": false },
      { "letter": "D", "text": "Copilot Studioは、メーカーが知識ソースやコネクタを使用するエージェントを設計・テスト・公開できるようにし、それらのエージェントをMicrosoft 365 Copilot、Webサイト、その他のアプリケーションなどのチャネルに公開できるようにする。", "isCorrect": true }
    ],
    "explanation": "正解はDである。Copilot Studioは、知識ソース(SharePoint、Dataverse、Webサイトなど)とコネクタを活用できるエージェントを構築・テスト・公開するためのエンドツーエンドのプラットフォームであり、それらのエージェントをMicrosoft 365 Copilot、スタンドアロンのWeb体験、その他のチャネルに公開できる。事業ユーザーが振る舞いを設計し、ITが環境・データ・コネクタを統制するという体制に適している。他の選択肢はCopilot Studioを監視専用と誤って説明するもの、エンドユーザー体験とメーカー向けツールを混同するもの、あるいはPower AppsやPower Automateを単純に置き換えるものとして範囲を過大に主張するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 417,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるソリューションアーキテクトが、新しいナレッジマイニングおよび検査プラットフォームにおいて3つのAzure AIサービスがどのように組み合わさるかを、技術に詳しくない関係者に説明している。各サービスを正しく位置づける一つの文を求めている。\n最も正確な選択肢はどれか。",
    "options": [
      { "letter": "A", "text": "Azure AI Visionはすべての企業データをホストし、Azure AI Searchは公開Webページのみを対象とし、Azure AI Foundryはスケジュールに従って学習済みモデルをスナップショットするバックアップサービスである。", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Visionは質問に対する自然言語の回答を生成し、Azure AI Searchはユーザーのアイデンティティを保護し、Azure AI FoundryはAIサブスクリプションのコストを一覧表示する課金ポータルである。", "isCorrect": false },
      { "letter": "C", "text": "Azure AI Visionはカスタムニューラルネットワークの学習専用の開発者向けツールであり、Azure AI SearchはSQLテーブル内のキーワード検索のためのものであり、Azure AI Foundryは単なるブラウザ内のコードエディターである。", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Visionは画像・動画解析を提供し、Azure AI Searchは検索やRAGのためにコンテンツをインデックス化・取得し、Azure AI Foundryはこれらの機能を使うAIアプリケーションとエージェントを構築・カスタマイズ・管理するための統合プラットフォームである。", "isCorrect": true }
    ],
    "explanation": "正解はDである。Azure AI Visionは、画像解析やOCRなど、事前構築済みおよびカスタムのコンピュータービジョン機能を提供する。Azure AI Searchは、コンテンツをインデックス化し、RAGを含むハイブリッド検索やベクトル検索をサポートするクラウド検索・取得サービスである。Azure AI Foundryはこれらの上位に位置し、Vision、Search、その他のモデルを呼び出すAIアプリやエージェントを設計・評価・運用するための統合環境である。他の選択肢はVisionとSearchをストレージおよび公開Web専用ツールと誤ってラベル付けするもの、Q&Aとアイデンティティ保護の役割を誤ったサービスに割り当てるもの、あるいは各サービスを単一のニッチな用途に縮小するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 418,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Tailwind Telecomは、個人向けモバイル事業の解約を減らしたいと考えている。彼らには以下がある:\n顧客ごとに数十の数値・カテゴリ特徴量を持つ5年分のラベル付き履歴(解約/非解約)。\n週次で顧客ごとの確率を生成し、ターゲットを絞った継続利用施策を行う要件。\n数百万人のアクティブ顧客がおり、推論コストとレイテンシーを効率化する必要がある。\nこのニーズに最も合うモデルアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "顧客履歴をプロンプトとして与え、解約しそうかを「判断」させ、各ユーザーに対して自由形式の説明を返す非常に大規模な生成言語モデル。", "isCorrect": false },
      { "letter": "B", "text": "顧客ごとの解約確率を予測するよう学習された、表形式データに対する教師あり分類モデル(例:勾配ブースティング木やロジスティック回帰)。", "isCorrect": true },
      { "letter": "C", "text": "解約ラベルを使わずに類似性によって顧客をグルーピングする教師なしクラスタリングモデルで、最小のクラスターにのみ継続利用施策を送る。", "isCorrect": false },
      { "letter": "D", "text": "十分な試行データが得られるまで顧客をランダムにフラグ付けするルールベースのシステムで、最初のルールを書いた後は変更しない。", "isCorrect": false }
    ],
    "explanation": "正解はBである。これは典型的なラベル付き表形式データの教師あり学習問題であり、過去の特徴量から解約確率を推定することが目的である。勾配ブースティング木やロジスティック回帰といった分類アルゴリズムは、大規模で構造化されたデータに適しており、数百万人の顧客に対して効率的で解釈可能な確率スコアを生成できる。他の選択肢は教師あり学習がより効率的な場面に重いモデルを使うもの、利用可能なラベルを無視するクラスタリング、あるいはデータから学習する代わりにランダムで静的なルールを導入するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 419,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある事業部門のリーダーが「AIソリューションが生産性を上げてさえいれば十分だ。責任あるAIについては動作が確認できた後で対応すればよい」と発言した。倫理・リスク・コンプライアンス部門のリーダーが参加するステアリング委員会で、あなたは回答を求められている。\n責任あるAIを最優先事項として扱うべき理由を最もよく説明している回答はどれか。",
    "options": [
      { "letter": "A", "text": "責任あるAIは主に広報の問題なので、最初の数か月で生産性指標が良好であれば展開後まで後回しにしてよい。", "isCorrect": false },
      { "letter": "B", "text": "責任あるAIは、AIシステムが実際の害を引き起こし得るために不可欠であり、公平性・安全性・プライバシー・アカウンタビリティといった原則は、当初から設計・展開・モニタリングを形づくるべきである。", "isCorrect": true },
      { "letter": "C", "text": "責任あるAIはゼロから学習されたモデルにのみ必要であり、構築済みのクラウドモデルを使うシステムには標準的なライセンス契約を超える追加の管理策は不要である。", "isCorrect": false },
      { "letter": "D", "text": "責任あるAIは規制当局が明示的に組織を調査した場合にのみ関係があるため、通常の業務の一部としてではなく、緊急時対応計画として扱うべきである。", "isCorrect": false }
    ],
    "explanation": "正解はBである。AIシステムは人々の機会、サービスへのアクセス、業務負荷に影響を与える。明確な安全策を設けて設計・運用されない場合、バイアスを増幅したり、センシティブな情報を漏らしたり、予測不能に振る舞ったりし得る。責任あるAIは、こうしたリスクを化粧的な後付けとして扱うのではなく、ライフサイクルに原則と管理策を組み込むことで、リスクを可視化し管理可能にする。他の選択肢は責任あるAIを単なる広報活動として軽視するもの、構築済みモデルを使えば責任が消えると想定するもの、あるいは規制調査への対応として位置づけ積極的な規律として扱わないものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 420,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Adventure Worksは、顧客契約、インシデントチケット、財務予測にアクセスできる社内生成AIアシスタントを展開している。CIOは支持的だが、「これは他の重要システムと同様に扱われるべきで、おもちゃとして扱ってはならない」と強調している。この展開における安全なAIが意味するものを明確にするよう求められている。\n目標を最もよく捉えている視点はどれか。",
    "options": [
      { "letter": "A", "text": "安全なAIとは、モデル、データ、プロンプトが他の重要なワークロードと同様に保護されるよう、ID、アクセス、データ保護、脅威モニタリングの管理策をAIスタック全体に適用することを意味する。", "isCorrect": true },
      { "letter": "B", "text": "モデルを自社の仮想ネットワークとデータセンターでホストすれば安全なAIは達成され、データ損失防止やロールベースのアクセス制御といった追加の管理策はほとんどのユースケースで不要になる。", "isCorrect": false },
      { "letter": "C", "text": "安全なAIは主にエンドユーザーによるプロンプトインジェクションの防止に重点を置き、インフラ、ID、データガバナンスは後の段階で標準的なITプロセスに従えばよい。", "isCorrect": false },
      { "letter": "D", "text": "安全なAIはモデル提供者の責任であるため、社内のセキュリティチームはAIソリューションを完全マネージドのブラックボックスとして扱い、既存の管理策を調整しなくてよい。", "isCorrect": false }
    ],
    "explanation": "正解はAである。安全なAIは、モデルがどこで動くかだけの問題ではなく、強力なIDおよびアクセス管理、ネットワークとデータの保護、ログとモニタリング、AI特有のリスクに合わせた脅威検知といったエンドツーエンドの管理策の問題である。このアシスタントは非常にセンシティブな情報を扱うため、組織の広範なセキュリティアーキテクチャに統合されなければならない。他の選択肢はホスティング場所が解決できる範囲を過大評価するもの、セキュリティをプロンプトインジェクションだけに狭めるもの、あるいは責任を提供者に誤って外部化するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 421,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Fabrikam Retailは、数百店舗向けの需要予測モデルを展開しようとしている。データサイエンスチームは次のアプローチを提案している:\n過去の販売・プロモーションデータをフィーチャーストアに取り込む。\n候補モデルをオフラインで学習・評価する。\n最良のモデルを直接本番環境に展開する。\n重大なインシデントが発生した場合にのみ再学習する。\nこれをライフサイクルの観点から批評するよう求められている。このシナリオに対して堅牢なMLライフサイクルを最もよく反映する調整はどれか。",
    "options": [
      { "letter": "A", "text": "展開後に継続的なモニタリングとフィードバックのフェーズを追加し、モデルの性能、ドリフト、ビジネスKPIを追跡し、定期的な再学習と再展開のトリガーとして利用する。", "isCorrect": true },
      { "letter": "B", "text": "展開を学習より前に移し、モデルが本番トラフィックからリアルタイムに学習できるようにする。これにより個別のオフライン評価やモニタリングが不要になる。", "isCorrect": false },
      { "letter": "C", "text": "フィーチャーストアを削除し、ライフサイクルの複雑さを避けるために生のテーブルから直接学習する。これによりプロセスが単純になり、モニタリングも不要になる。", "isCorrect": false },
      { "letter": "D", "text": "オフライン評価のフェーズを、事業関係者による一度限りの承認に置き換える。測定された性能指標よりも関係者の承認の方が重要だからである。", "isCorrect": false }
    ],
    "explanation": "正解はAである。現実的なMLライフサイクルは反復的である:問題定義、データ・特徴量の準備、学習・評価、展開、そしてモニタリングと改善。多数の店舗を対象とした需要予測では、行動・競合・プロモーションの変化に応じて性能がドリフトする。モデルの精度、データドリフト、ビジネスKPIを計測する仕組みが不可欠であり、再学習と再展開の明確なトリガーが必要である。他の選択肢はライフサイクルを逆転させ本番環境を実験場にするもの、フィーチャーストアとモニタリングを取り除き再現性を損なうもの、あるいは関係者の承認を定量的な証拠の代替として扱うものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 422,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contoso Healthは、承認済みの臨床ガイドラインと社内ポリシー文書のみに基づいて質問に回答しなければならない臨床医向け生成AIアシスタントを展開している。プロジェクトスポンサーは、特定の技術スタックを選ぶ前に、根拠づけ(グラウンディング)のアプローチについて事前に明確にすべき業務要件を尋ねている。\n根拠づけに特有の業務上の懸念を最もよく反映している要件はどれか。",
    "options": [
      { "letter": "A", "text": "どの社内ソースを使用できるか、回答はどの程度最新でなければならないか、回答がいつそれらのソースへの引用を示すべきかを定義する。", "isCorrect": true },
      { "letter": "B", "text": "入手可能な最大のモデルを選び、レイテンシーとコストが増えても漏れがないようにすべての質問とすべての文書をそのモデルに送ることを約束する。", "isCorrect": false },
      { "letter": "C", "text": "既存のCRM、メール、ファイル共有をすべて初日に完全に取り込むよう義務付け、カバレッジを制限する可能性のあるスコープ決定を避けるよう促す。", "isCorrect": false },
      { "letter": "D", "text": "取得インデックスをシンプルかつ一様に保つために、根拠づけに使用するすべてのデータをメタデータやセキュリティラベルのない自由形式のプレーンテキストに変換することを要求する。", "isCorrect": false }
    ],
    "explanation": "正解はAである。根拠づけとは、定義されたソースによってモデルの回答を制約し支援することである。どのソースが対象範囲に含まれるか、どの程度の鮮度が必要か、どのような条件でユーザーに引用を示す必要があるかを明確にすることは、根拠づけ戦略と下流のガバナンスを直接形づくる業務レベルの要件である。他の選択肢はモデルサイズとブルートフォースなコンテキスト詰め込みに注目するもの、「すべてをインデックス化する」ことを原則として推進し法務・プライバシーの制約と衝突するもの、あるいはメタデータとラベルを取り除くことでガバナンスを積極的に損なうものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 423,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "CEOは、組織全体の戦略とリスクを調整するAI委員会を望んでいる。いくつかの提案が出ている:\n一つはシニアエンジニアのみによる技術専門の委員会を提案する。\n別の提案は小規模な法務専任の委員会を提案する。\n第三の提案は、正式な憲章と意思決定権限を持つ部門横断のグループを提案する。\n効果的なAI委員会の運営方法を最もよく反映する設計はどれか。",
    "options": [
      { "letter": "A", "text": "内部の政治や制約に影響されずにAIの動向を助言できるよう、外部コンサルタントのみで構成される委員会を組成する。", "isCorrect": false },
      { "letter": "B", "text": "共通の構造を持たない独立したAI委員会を各プロダクトチームごとに作り、各グループが独自の原則とリスク許容度を設定できるようにする。", "isCorrect": false },
      { "letter": "C", "text": "事業、技術、リスク、法務、人事、業務部門を含む部門横断のAI委員会を設立し、明確な憲章、会議の頻度、AI戦略・ポリシー・主要構想に対する権限を持たせる。", "isCorrect": true },
      { "letter": "D", "text": "IT部門の単一の「AIチャンピオン」を指名し、この役割をAI委員会と呼び、意思決定を迅速にし、意見が多すぎて物事が遅くなることを避ける。", "isCorrect": false }
    ],
    "explanation": "正解はCである。効果的なAI委員会は、事業・技術・統制機能からの意思決定者を結び付け、方向性を定め、重要な構想を承認し、トレードオフを解決し、AI投資が戦略とリスク許容度に合致していることを確認する。正式な憲章、範囲、会議の頻度は、象徴的な場ではなく、権限と継続性を与える。他の選択肢は内部の説明責任とオーナーシップを欠く外部頼みのもの、ガバナンスを分断し不整合な基準を招くもの、あるいは意思決定を一人に集中させ事業価値・技術的実現性・リスクの均衡を難しくするものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 424,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "オンライン決済の不正検知モデルは、立ち上げ時には良好な性能を示していたが、新しい決済手段や攻撃パターンが出現するにつれて徐々に性能が低下している。データドリフトが疑われ、入力データが学習時のデータセットと似ていなくなっていると考えられる。\n最も適切な対応は何か。",
    "options": [
      { "letter": "A", "text": "不正損失が2倍になるまで何もしない。早すぎる再学習は元のモデルの挙動や解釈可能性を失うリスクがある。", "isCorrect": false },
      { "letter": "B", "text": "データを分析せずにすぐに特徴量を追加し、複雑さを増やせば新しいパターンに自動的に対応できると想定する。", "isCorrect": false },
      { "letter": "C", "text": "本番データと学習データを比較するモニタリングを導入し、どの特徴量がドリフトしているかを分析し、再学習・再展開の前に学習データセットを更新またはリバランスする。", "isCorrect": true },
      { "letter": "D", "text": "モデルを永久に固定し、新しい決済手段をすべてブロックすることでデータ分布が変化しないようにし、モニタリングの必要性を回避する。", "isCorrect": false }
    ],
    "explanation": "正解はCである。データドリフトのモニタリングにより、入力データが学習時の分布からどの程度離れているか、どの特徴量が影響を受けているかを検知できる。その知見が、再学習前のデータ更新・リバランス・特徴量エンジニアリングの方向性を示し、モデルを現在のパターンに整合させ、実際の利用状況を反映させ続けることができる。他の選択肢は深刻な被害が出るまで待つもの、原因を理解せずに複雑さに飛びつくもの、あるいはモデルの周囲で現実を固定しようとする実現不可能なアプローチである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 425,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contosoの財務チームは、月次業績説明用のCopilot風アシスタントをテストしている。同じ財務データセットを使って次のことに気づいた:\n「これを説明して」のような曖昧なプロンプトを与えると、実際の要因にほとんど触れない一般的な解説が生成される。\n事業コンテキスト、対象読者、望む構成を具体的に指定すると、出力はより洞察に富み、社内の用語に合うものになる。\nモデルの設定(デプロイ、temperature、最大トークン数)はテスト間で変更していない。\nステアリング会議で、これがプロンプトエンジニアリングについて何を示しているかを説明するよう求められている。最も適切な回答はどれか。",
    "options": [
      { "letter": "A", "text": "プロンプトエンジニアリングは主にモデルの学習データを変化させるため、設定を変えなくても良いプロンプトはより正確な結果を生む。", "isCorrect": false },
      { "letter": "B", "text": "プロンプトエンジニアリングは主にレイテンシーに影響する。詳細なプロンプトはより良い洞察があるかのような印象を与えるが、トークンレベルでは内容は同一である。", "isCorrect": false },
      { "letter": "C", "text": "プロンプトエンジニアリングは、より明確な目的・コンテキスト・制約を与えることで、事前学習済みモデルがその能力をどのように適用するかを形づくる。そのため、モデル自体を変更せずに、より豊富なプロンプトが関連性と有用性を大きく改善できる。", "isCorrect": true },
      { "letter": "D", "text": "プロンプトエンジニアリングはシステムメッセージを変更する場合にのみ関係し、対象読者や構成に関するユーザープロンプトはモデルの挙動に意味のある影響を与えない。", "isCorrect": false }
    ],
    "explanation": "正解はCである。プロンプトエンジニアリングはモデルを再学習するものではないが、タスク・コンテキスト・出力の期待値を明確にすることで、プロンプトベースのモデルの振る舞いに大きく影響する。デプロイが変わっていない状態で関連性と用語の鋭い改善が見られることは、より良いプロンプトが同じモデルからより意思決定に使える説明文を生み出すことを直接示している。他の選択肢はプロンプトエンジニアリングが学習データや重みを変更すると誤って説明するもの、出力がトークンレベルで同一だという誤った主張、あるいはプロンプトエンジニアリングをシステムメッセージだけに不当に限定するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 426,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある小売業者が、成功したAIパイロットからMicrosoft 365 Copilotと複数の業務系AIアプリの本格展開へ移行している。CIOは、ガバナンスとAI委員会に整合しつつ価値実現を加速する専任の導入チームを望んでいる。\nこの導入チームはどのように構成され、何を担うべきか。",
    "options": [
      { "letter": "A", "text": "ライセンスと接続性を設定するIT内の小規模な技術チームを立ち上げ、ユースケースの選定、コミュニケーション、研修は完全に各部門に委ねる。", "isCorrect": false },
      { "letter": "B", "text": "事業、IT、人事、コミュニケーションを含む部門横断の導入チームを編成し、ユースケースのバックログ、変更管理、研修、フィードバックループをリスク部門とAI委員会と連携しながら担う。", "isCorrect": true },
      { "letter": "C", "text": "各部門に「パワーユーザー」を指名させ、時々ステータス会議に参加させる程度にし、チームが窮屈に感じないよう導入活動をインフォーマルに保つ。", "isCorrect": false },
      { "letter": "D", "text": "外部コンサルティング会社を雇い、6週間の導入ワークショップを実施してもらい、その後社内チームを解散して、それ以降のAI利用は完全に自然発生的なものとして扱う。", "isCorrect": false }
    ],
    "explanation": "正解はBである。本格的な導入チームは、事業と技術の両方の視点を横断し、行動変容のために人事・コミュニケーションと連携し、ガバナンスと密接に協働してユースケースの優先順位付け、変更管理、研修設計を行い、現場からの学びを戦略にフィードバックする。他の選択肢は導入を設定作業に限定するもの、「パワーユーザー」の非公式な努力に依存するもの、あるいは外部支援を過度に活用した後に内部の能力を取り除くものであり、いずれも持続的な導入を生まない。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 427,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Copilot展開から6週間後、利用データでは一部の熱心な初期ユーザーのみが日常的にツールを使っていることが分かった。フィードバックセッションでは、多くの従業員が雇用への不安を抱き、一部のマネージャーが事業価値に懐疑的で、セキュリティチームがデータ保護について繰り返し疑問を呈していることが明らかになった。\nこのシナリオにおける導入の主な障壁を最もよく要約する説明はどれか。",
    "options": [
      { "letter": "A", "text": "主な障壁は高度な機能の不足であり、AIツールがすべての場面で人間の性能に及ばないためにユーザーが抵抗している。", "isCorrect": false },
      { "letter": "B", "text": "主な障壁はライセンスモデルが複雑すぎることであり、ライセンスを簡素化すれば文化的・セキュリティ的な懸念は自然に解消する。", "isCorrect": false },
      { "letter": "C", "text": "雇用喪失への不安、明確な価値の物語の欠如、不均一なスキル、未解決のセキュリティ上の疑問は、典型的な導入の障壁であり、単なる機能追加ではなく、的を絞ったコミュニケーション、研修、ポリシーの明確化が必要である。", "isCorrect": true },
      { "letter": "D", "text": "主な障壁は純粋に技術的なレイテンシーとモデル品質の問題であり、文化・リーダーシップ・セキュリティに関する懸念は大規模なAI導入にほとんど影響しない。", "isCorrect": false }
    ],
    "explanation": "正解はCである。説明されているパターン—雇用への不安、懐疑的なマネージャー、セキュリティへの懸念—は典型的な人とガバナンスの摩擦である。これを克服するには、価値のストーリーテリング、明確なガードレール、可視的なリーダーシップの支持、体系的な啓発が必要であり、単に機能を追加したりライセンスを変更したりするだけでは解決しない。他の選択肢は能力が核心的な問題だと想定するもの、ライセンスに過度に注目し人的・リスク的な側面を無視するもの、あるいは文化とセキュリティを軽視するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 428,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある医療機関は、Microsoft 365上の患者メモを参照して退院時サマリーを作成する生成AIアシスタントを展開したいと考えている。CIOは、臨床医向けに有効化する前に理解しておくべきことを尋ねている。\nAIトランスフォーメーションリーダーが主導すべきインパクト評価を最もよく反映しているアクションはどれか。",
    "options": [
      { "letter": "A", "text": "プロンプト品質とモデルの精度に注力し、ログ記録・保持・アクセスパターンは規制当局が懸念を提起した場合にパイロット後に見直せばよい。", "isCorrect": false },
      { "letter": "B", "text": "AIコンポーネントのログとモニタリングをすべて無効にし、プロンプトや回答の追加コピーが一切存在しないようにする。これによりほとんどの監査証跡が失われても構わない。", "isCorrect": false },
      { "letter": "C", "text": "プロンプトと出力がサービス間でどのように流れるか、何がログ・保存されるか、誰がアクセスできるか、利用がどのように計測されるかを可視化し、それらのデータフローに合わせてプライバシー、セキュリティ、コスト管理を整合させる。", "isCorrect": true },
      { "letter": "D", "text": "どのAIソリューションも患者データベース全体を海外リージョンに複製してしまうと想定し、唯一の安全な選択肢は臨床データでのAI利用をすべて禁止し、公開情報のみに限定することだとする。", "isCorrect": false }
    ],
    "explanation": "正解はCである。これはAIをデータフロー、アクセスサーフェス、コスト要因の変化として扱うアプローチである。プロンプトと出力がどこへ流れ、どのサービスがそれらをログに記録し、誰がアクセスでき、どのように課金されるかを明示的に可視化することで、組織は想定ではなく実際のアーキテクチャに合わせてプライバシー規則、セキュリティ管理策、コスト管理を適用できる。他の選択肢はプライバシーとセキュリティを先送りするもの、可観測性を取り除きすぎるもの、あるいは最初から最悪のケースを想定し臨床的な価値を可能にする設計を放棄するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 429,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Tailwind Retailはプロモーションを推奨するモデルを望んでいる。彼らには以下がある:\n商品、価格、時間、店舗を含むトランザクションテーブル\n顧客属性(年齢層、ロイヤルティティア、地域)\n苦情や好みに関するコールセンター担当者の自由記述メモ\nデータの種類を活用してモデルを改善する最良のアプローチはどれか。",
    "options": [
      { "letter": "A", "text": "すべてのフィールドを一つの長い文字列として生テキストとして扱い、構造化データと非構造化データを区別せずに言語モデルを学習する。", "isCorrect": false },
      { "letter": "B", "text": "テーブルからの構造化特徴量をコアモデルに使用し、自由記述メモから追加の信号(トピックや感情など)を抽出して、特徴量として組み込む。", "isCorrect": true },
      { "letter": "C", "text": "構造化データを完全に無視し、自由記述フィールドのみで学習する。十分なテキストがあれば言語モデルは常に表形式モデルを上回るからである。", "isCorrect": false },
      { "letter": "D", "text": "モデル化が難しいためすべての自由記述フィールドを削除する。数値・カテゴリ特徴量に依存すれば、すべての場面で性能が向上することが保証される。", "isCorrect": false }
    ],
    "explanation": "正解はBである。トランザクションおよび顧客テーブルは本来的に表形式の特徴量に適しており、テキストメモはトピック、感情、埋め込みといった追加の特徴量に変換することで追加の信号を提供できる。各データタイプに適した表現を使うことは、すべてを一つのテキストブロックに平坦化するよりも通常高い性能と解釈可能性をもたらす。他の選択肢は表形式データの構造を失わせるもの、強力な構造化信号を捨てテキストが常に優れていると仮定するもの、あるいは好みや不満を説明し得る自由記述メモの豊富なコンテキストを捨てるものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 430,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "ある組織は2つのAzure AIワークロードを計画している:\n利用状況が予測しにくい新しい実験的AIアシスタント。\n少なくとも1年間はほぼ安定した負荷で稼働する大容量の文書要約サービス。\nCFOは、Azure AIサービスにおける従量課金と前払い・コミットメントモデルの違いを理解し、適切な組み合わせを選びたいと考えている。\n最も適切なガイダンスはどれか。",
    "options": [
      { "letter": "A", "text": "モニタリングの必要性をなくすため、すべてのワークロードに常に前払いを選ぶ。前払いした時点で実際の利用状況や単価を追跡する意味はなくなる。", "isCorrect": false },
      { "letter": "B", "text": "予測しにくい、または利用量の少ない実験には従量課金を使い、実際の消費分のみを支払う。安定した高負荷のワークロードには前払いやコミットメントティアを検討し、割引とより予測可能な支出を得る。", "isCorrect": true },
      { "letter": "C", "text": "開発中のみ従量課金を使う。アプリが本番に達するとAzureは自動的に今後12か月分の前払いモデルに切り替える。", "isCorrect": false },
      { "letter": "D", "text": "前払いキャパシティはストレージ専用に確保する。AzureのAIおよび推論サービスはコミットメントオプションなしの従量課金のみで提供される。", "isCorrect": false }
    ],
    "explanation": "正解はBである。Azure AIサービスは一般に、不規則または実験的なワークロードに適した従量課金の消費型価格を提供し、安定した大容量利用にはプロビジョニングされたスループットやコミットメントティアといったコミットメント型のオプションを提供する。後者は多少の柔軟性を犠牲にして、より低い実効レートとより予測可能な予算を得られる。他の選択肢は前払いがコスト管理の必要性をなくすと想定するもの、存在しない自動変換を説明するもの、あるいは大規模ワークロード向けのコミットメントやキャパシティオプションを無視するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 431,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso Financeは、Teams、Outlook、SharePoint、Excelを含むMicrosoft 365を大量に利用している。リーダーたちは次のことができる「Finance Copilot」を望んでいる:\nポリシー文書やSharePointサイトからの質問に回答する\n簡単なワークフローを実行する(発注の起票、チケットの起票)\nMicrosoft 365のセキュリティとコンプライアンスの境界内に留まる\nエンジニアリングチームは小規模で、数か月ではなく数週間で価値を得たいと考えている。\nこの要件に最も合う戦略はどれか。",
    "options": [
      { "letter": "A", "text": "独自のUI、カスタムAPI、別の認証を備えたAzure上の完全カスタムAIポータルを構築し、ユーザーに財務業務の大部分をMicrosoft 365からこの新しいサイトへ切り替えるよう求める。", "isCorrect": false },
      { "letter": "B", "text": "すべてのポリシーと財務データを自前で複製して保持するサードパーティの財務チャットボットSaaSを購入し、セキュリティについてはその組み込みの汎用管理策に依拠する。", "isCorrect": false },
      { "letter": "C", "text": "拡張機能フレームワーク(エージェント、コネクタ、プラグイン)を使ってMicrosoft 365 Copilotを拡張し、財務エージェントが既存のSharePointコンテンツやバックエンドシステムを使いながらMicrosoft 365環境内で動作できるようにする。", "isCorrect": true },
      { "letter": "D", "text": "OpenAIモデルを直接呼び出すAzure上の新しい生成AIマイクロサービスを構築し、JSON APIを公開し、採用が実証された後にアドホックなスクリプトでCopilotに組み込むことを後で試みる。", "isCorrect": false }
    ],
    "explanation": "正解はCである。エージェントとコネクタでMicrosoft 365 Copilotを拡張することで、ContosoはSharePointや業務系APIといった既存のコンテンツとプロセスを再利用しながら、Microsoft 365のID、コンプライアンス、監査の範囲内に留まることができる。完全なカスタム構築に比べて価値実現までの時間を短縮し、別のSaaSへのデータ移動も避けられる。他の選択肢は大規模なエンジニアリング投資を要求しユーザーを引き離すもの、別のデータサイロを持ち込むもの、あるいは先にカスタムバックエンドを作りCopilotとの統合を後回しにするものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 432,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoは複数の生成AIアシスタント(顧客向け、社内向け、バッチコンテンツ生成)を構築している。CIOは「シャドーAI」を避けたいと考え、これらのワークロードにAzure AIサービスを使うことが、チームが別のクラウドや管理されていないオープンソースで独自のスタックを立てるよりも望ましい理由を尋ねている。\n生成AIにおけるAzure AIサービス利用の利点を最もよく捉えている説明はどれか。",
    "options": [
      { "letter": "A", "text": "Azure AIサービスは、エンタープライズ向けのスケーラビリティ、ID統合、セキュリティ管理策を備えたマネージドモデルを提供するため、チームは独自のAIインフラを構築・強化する代わりにビジネスロジックに集中できる。", "isCorrect": true },
      { "letter": "B", "text": "Azure AIサービスは主に単一VM上の小規模な試作向けに設計されているため、大規模または規制対象のワークロードは複雑なセキュリティやコンプライアンス設定を避けるためにAzureから外すべきである。", "isCorrect": false },
      { "letter": "C", "text": "Azure AIサービスはネットワークセキュリティを不要にする。アプリとモデル間のすべての通信は、レイテンシーを最小化しルーティングを簡素化するために組織のファイアウォールを自動的に迂回するからである。", "isCorrect": false },
      { "letter": "D", "text": "Azure AIサービスは、生成モデルが完全に正確で偏りのない出力を生成することを保証し、責任あるAIの実践、テスト、人間の監視を不要にする。", "isCorrect": false }
    ],
    "explanation": "正解はAである。Azure AIサービスは、エンタープライズグレードのID、ネットワーク、セキュリティ機能を備えたモデルへのスケーラブルでマネージドなアクセスを提供する。これによりContosoは、各チームがモデルホスティング環境をそれぞれ構築・保護する代わりに、統制されたプラットフォームに標準化しつつ、エンジニアリングの労力をビジネスワークフローに集中させることができる。他の選択肢はAzureの対象範囲を逆に説明するもの、ネットワークとセキュリティの管理策が不要だと誤って主張するもの、あるいは技術的な保証を過大に主張するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 433,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "画像解析やOCRなどのコンピュータービジョン機能を主に提供するAzure AIサービスは ______ である。",
    "options": [
      { "letter": "A", "text": "Azure AI Search cognitive service", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Foundry platform", "isCorrect": false },
      { "letter": "C", "text": "Azure Maps routing service", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Vision", "isCorrect": true }
    ],
    "explanation": "正解はDである。Azure AI Visionは、画像解析、物体検出、画像や文書に対するOCRを含む、事前構築済みおよびカスタマイズ可能なコンピュータービジョン機能を公開する。アプリケーションやエージェントに視覚コンテンツを「見て」解釈させる必要がある場合に適したサービスである。他の選択肢は検索・取得サービス、AIアプリやエージェントの構築・管理プラットフォーム、地理空間やルーティングのサービスであり、いずれもコンピュータービジョンAPIではない。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 434,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あるサポート組織は、Azureに保存された何千件ものPDF、Webページ、ナレッジ記事から「使い方」の質問に回答できる生成AIアシスタントを構築したいと考えている。また、Azure OpenAIを使った検索拡張生成(RAG)を利用したいと考えている。\nこのアーキテクチャにおいてAzure AI Searchをどのように位置づけるべきか。",
    "options": [
      { "letter": "A", "text": "Azure AI Searchを使って、アプリケーションやRAGワークロードのために異種コンテンツを全文検索・ベクトル検索・ハイブリッド検索でインデックス化・照会する。", "isCorrect": true },
      { "letter": "B", "text": "Azure AI Searchを使って、ノートブック環境で自社の文書のみを使い、組織内のすべてのシナリオ向けに大規模言語モデルをゼロから学習する。", "isCorrect": false },
      { "letter": "C", "text": "Azure AI Searchを主にSaaSアプリのIDプロバイダーとして使い、すべてのサインインフローにおいてMicrosoft Entra IDを置き換える。", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Searchを使ってコンテナイメージをホストし、検索ベースのコントロールプレーンを通じてKubernetesクラスターを管理する。", "isCorrect": false }
    ],
    "explanation": "正解はAである。Azure AI Searchは、コンテンツをインデックス化し、全文検索・ベクトル検索・ハイブリッド検索をサポートするクラウド検索・取得サービスである。RAGソリューションにおける取得レイヤーとして一般的に使用され、関連するスニペットをAzure OpenAIのような生成モデルに渡すことで、アシスタントが自社データに根拠づけた回答をできるようにする。他の選択肢はAzure AI Searchが提供していないモデル学習環境を説明するもの、Searchとアイデンティティ管理を混同するもの、あるいはコンテナ・クラスター管理を誤って割り当てるものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 435,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある銀行は、都市部の給与所得者の顧客データにほぼ完全に基づいて信用リスクモデルを学習させているが、自営業者が多い地方に展開する計画である。テスト時、新しい地域での性能は低く、謝絶率が急増した。\nAIトランスフォーメーションリーダーとして、根本原因をどう説明すべきか。",
    "options": [
      { "letter": "A", "text": "問題は純粋にモデルアーキテクチャにある。より大きなニューラルネットワークに切り替えれば、データを変えなくても欠けているパターンを自動的に学習できる。", "isCorrect": false },
      { "letter": "B", "text": "学習データが対象母集団を代表していない。そのため、モデルは一つの属性セグメントのパターンを学習し、過小評価されていたまたは存在しなかったグループへの一般化が不十分になっている。", "isCorrect": true },
      { "letter": "C", "text": "問題はハイパーパラメータのみにある。学習率とバッチサイズを調整すれば、データの分布にかかわらずモデルはすべての地域を同じように扱うようになる。", "isCorrect": false },
      { "letter": "D", "text": "モデルは過度に正則化されており「公平すぎる」状態にあるため、新しい地域での謝絶率が下がるまで正則化を意図的に減らすべきである。", "isCorrect": false }
    ],
    "explanation": "正解はBである。モデルは母集団の狭い一部でのみ学習されており、その学習された決定境界はその顧客層を反映している。学習時に存在しなかった、または稀であった地域や顧客属性に展開されると、特に自営業者のようなエッジケースで性能が低下する。他の選択肢はモデルサイズが欠けている信号を補えると想定するもの、ハイパーパラメータの影響を過大評価するもの、あるいは公平性と正則化を誤診するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 436,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "ある通信会社が解約モデルを学習している最中に、次のことが判明した:\n「解約」の記録方法のバグにより、ラベルの10%が誤っている\n一部の重要な特徴量がシステムによって単位が一致していない\n最近のレコードの多くで重要なフィールドが欠落している\nこのデータ品質がモデルにどう影響するかを最も正確に説明しているのはどれか。",
    "options": [
      { "letter": "A", "text": "最新のアルゴリズムはラベルノイズや単位の不整合を学習中に無視するよう明確に設計されているため、モデルはほとんど影響を受けない。", "isCorrect": false },
      { "letter": "B", "text": "不良なラベル、単位の不整合、欠損値は、モデルが学習するパターンを歪め、精度を下げ、特に境界線上の顧客において出力の信頼性を損なう可能性がある。", "isCorrect": true },
      { "letter": "C", "text": "欠損値のみが重要である。最適化プロセスがラベルの誤りや単位の問題を直接見ていないため、これらは無関係である。", "isCorrect": false },
      { "letter": "D", "text": "データ品質の問題は学習速度にのみ影響し、モデルの挙動には影響しない。そのため主なリスクは予測の悪化ではなく学習時間の増加である。", "isCorrect": false }
    ],
    "explanation": "正解はBである。ノイズの多いラベル、一貫性のない特徴量スケール、欠損データはいずれも、モデルが学習できる信号を劣化させ、全体的な性能と境界線付近の意思決定の両方に影響する。実際には精度を下げ、不安定さをもたらし、バイアスを微妙に隠したり増幅したりすることがある。他の選択肢は頑健性を過大評価するもの、ラベルや単位の問題を無関係とする誤った主張、あるいは品質問題が性能のみに影響し挙動には影響しないという誤った主張である。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 437,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Fabrikam Manufacturingは3つのAI構想を計画している:\nカメラ映像から不良部品を検知する生産ラインでの外観検査。\n現場エンジニア向けに、何千件もあるPDFやWikiページを対象としたセルフサービスのトラブルシューティング検索。\nMicrosoft製・非Microsoft製の両方のモデルを使って複数のAIアプリとエージェントを設計・評価・管理する中央プラットフォーム。\nAzure AIサービスへの最も適切なマッピングはどれか。",
    "options": [
      { "letter": "A", "text": "画像からの自動欠陥検知にはAzure AI Visionを使い、トラブルシューティングコンテンツのインデックス化と検索にはAzure AI Searchを使い、基盤となるAIアプリとエージェントを設計・オーケストレーション・管理するプラットフォームとしてAzure AI Foundryを使う。", "isCorrect": true },
      { "letter": "B", "text": "外観検査にはAzure AI Searchを使い、Azure AI Foundryを文書インデックスとして使い、Azure AI Visionは各環境にデプロイされているモデルを確認するための管理ダッシュボードとしてのみ使う。", "isCorrect": false },
      { "letter": "C", "text": "画像の取り込み、検索の実行、文書管理をポータル内で直接行うため、3つすべてにAzure AI Foundryのみを使う。これは専門的なAIサービスの必要性をすべて置き換えるからである。", "isCorrect": false },
      { "letter": "D", "text": "PDFの保存にはAzure AI Visionを使い、カメラ映像のモニタリングにはAzure AI Searchを使い、Azure AI Foundryは展開統計のオフラインレポーティングツールとしてのみ使う。", "isCorrect": false }
    ],
    "explanation": "正解はAである。Azure AI Visionは画像・動画解析を対象としており、外観上の欠陥検知に適している。Azure AI Searchは異種コンテンツのインデックス化を目的として設計されており、セルフサービスのトラブルシューティング向けの検索を実現する。Azure AI Foundryは、これらのAIアプリケーションとエージェントをポートフォリオとして設計・設定・管理するための統合プラットフォームを提供する。他の選択肢はAI SearchとVisionの役割を入れ替えるもの、Foundryが専門サービスを置き換えると誤解するもの、あるいはVisionとSearchの役割を完全に誤って割り当てるものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 438,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contosoは新しいAIプラットフォームを構築している。CTOは、Azure AI Vision、Azure AI Search、Azure AI Foundryという3つのAzure AIサービスがどのように組み合わさるかをビジネス視点で説明するよう求めている。\nエンドツーエンドのソリューションにおけるそれぞれの役割を最もよく捉えている説明はどれか。",
    "options": [
      { "letter": "A", "text": "Azure AI Visionは画像・動画を解析し、Azure AI Searchはコンテンツをインデックス化し、Azure AI Foundryは主に課金ポータルである。", "isCorrect": false },
      { "letter": "B", "text": "Azure AI Visionはコンピュータービジョンを追加し、Azure AI Searchはインデックス化されたデータに対する検索を実現し、Azure AI FoundryはAIアプリとエージェントを構築・管理するプラットフォームである。", "isCorrect": true },
      { "letter": "C", "text": "Azure AI Visionはすべてのデータを保存し、Azure AI Searchは言語モデルを学習し、Azure AI Foundryはあらゆるワークロードとリージョンに対応する設定不要のデスクトップIDEである。", "isCorrect": false },
      { "letter": "D", "text": "Azure AI Visionはアイデンティティを保護し、Azure AI Searchはファイアウォールを管理し、Azure AI Foundryは仮想マシンをバックアップする。", "isCorrect": false }
    ],
    "explanation": "正解はBである。Azure AI Visionは画像・動画解析のためのコンピュータービジョン機能を提供する。Azure AI Searchは全文検索・ベクトル検索・ハイブリッド検索によって自社コンテンツをインデックス化・取得する。Azure AI Foundryはこれらの上位に位置し、VisionやSearchなどのモデルやサービスを呼び出すAIアプリケーションとエージェントを設計・カスタマイズ・運用するための統合プラットフォームである。他の選択肢はFoundryを課金ポータルとして過小評価するもの、各サービスの役割を完全に誤って割り当てるもの、あるいはこれらをID・ネットワーク・バックアップ製品と混同するものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 439,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "Contoso Bankは現在、複数のAIシステムを使用している:解約しそうな顧客を予測するモデル、不正検知のための異常検知モデル、そして顧客向けに個別化された積立プランのメールを自動起草する新しい構想である。\n経営ステアリング委員会でCIOは、新しい構想が既存のMLモデルとどう異なるのかを明確にするよう求めている。\nこの文脈における生成AIと他の一般的な企業向けAIモデルの違いを最もよく捉えている説明はどれか。",
    "options": [
      { "letter": "A", "text": "生成AIはオンプレミスではなくクラウドで動作するAIすべてを指し、他のAIモデルは通常自社が所有するデータセンターで動作する。", "isCorrect": false },
      { "letter": "B", "text": "生成AIモデルはデータに対する確率分布を学習し、テキスト・画像・コードなどの新しいコンテンツを生成できる。一方、他の多くの企業向けMLモデルは、既存の特徴量に基づいてラベル・スコア・異常を予測することに重点を置いている。", "isCorrect": true },
      { "letter": "C", "text": "生成AIは常に非構造化テキストのみを対象とし、他のAIモデルは構造化された数値データに限定され、画像や音声には適用できない。", "isCorrect": false },
      { "letter": "D", "text": "生成AIはルールベースのエンジンを完全に置き換えるものであり、他のAIタイプはすべての意思決定に明示的にコード化されたif/thenルールに依然として依拠している。", "isCorrect": false }
    ],
    "explanation": "正解はBである。生成モデルは入力データの根底にある分布をモデル化するよう学習されるため、既存の例を分類・採点するだけでなく、メール・応答・画像・コードといった新しく妥当なサンプルを生成できる。このシナリオでは、個別化された積立プランのメールの自動起草は生成的なタスクであり、主に判別的または予測的なタスクである解約予測や異常検知とは異なる。他の選択肢はホスティング場所で定義しようとするもの、モダリティの範囲を誤って限定するもの、あるいはルールの置き換えを核心的な差異としているが、いずれも誤りである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 440,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "あなたの組織はWindowsデバイスを標準化し、Microsoft 365 Copilotを展開している。人々は次のものが表示される理由に混乱している:\nタスクバーのCopilot in Windows\nMicrosoft 365 Copilotアプリ\nWord、Excel、Outlook、Teams内のCopilot機能\nこれらの体験がどう異なるかを高いレベルで説明する必要がある。\n最も正確な説明はどれか。",
    "options": [
      { "letter": "A", "text": "Copilot in Windowsは、Office文書を作成・編集し業務データを管理できる唯一のバージョンであり、Microsoft 365 CopilotとCopilotアプリは一般的なWeb上の質問への回答に限定され、組織コンテンツとは一切やり取りしない。", "isCorrect": false },
      { "letter": "B", "text": "Copilot in WindowsはアプリやワークフローへのきっかけとなるOSレベルの入口であり、Copilotアプリはクロスデバイスのチャットとエージェントに重点を置き、Microsoft 365 Copilotは組織のMicrosoft Graph業務データに根拠づけられた豊富なアプリ内機能を追加する。", "isCorrect": true },
      { "letter": "C", "text": "Copilotアプリ、Copilot in Windows、Microsoft 365 Copilotはすべて全く同じ機能と制限を共有しており、Microsoftは開く場所によってアイコンを変えているだけである。", "isCorrect": false },
      { "letter": "D", "text": "Microsoft 365 Copilotは家庭用PCの消費者専用であり、Copilot in WindowsとCopilotアプリはMicrosoft Entra IDを持つ法人テナント専用で、個人アカウントでは使用できない。", "isCorrect": false }
    ],
    "explanation": "正解はBである。Copilot in Windowsは、アプリやワークフローへ引き渡せるOSレベルの入口をユーザーに提供する。Microsoft 365 Copilotアプリは、クロスデバイスのチャット体験、ファイル中心のワークフロー、エージェントを提供する。Microsoft 365 Copilotは、Word、Excel、PowerPoint、Outlook、Teamsといったアプリ内で、Microsoft Graphを使って既存の権限のもとユーザーの業務コンテンツに根拠づけた、深くコンテキストに応じた機能を有効にする。他の選択肢はCopilot in Windowsを過大評価し他のサーフェスを過小評価するもの、各サーフェスを単なるブランディングの違いとして扱うもの、あるいは対象ユーザーの実態を逆転させるものである。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 441,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "物流会社のNovaris社は、Microsoft 365 Copilotのパイロット運用を行っており、Azure環境でMicrosoft Foundry、Foundry Tools、Azure AI Search、Azure Vision、Microsoft Copilot Studioを利用できます。同社はAI変革プログラム全体で使用するMicrosoftサービスを選定する必要があり、次の4つの要件があります。\n要件1: Word、Outlook、Teams、PowerPoint、Excel内で日常的にAI支援を提供する。\n要件2: 承認済みの手順を取得し、インシデント対応ワークフローを呼び出せる、グラフィカルなローコードの社内エージェントを作成する。\n要件3: モデルの選定、評価、監視を含む、スケーラブルな外部向け請求処理ソリューションのプラットフォームを提供する。\n要件4: 配送物の写真から視覚的な情報を抽出する。\nどの組み合わせを使用すればよいですか。",
    "options": [
      { "letter": "A", "text": "要件1: Microsoft 365 Copilot / 要件2: Azure AI Search / 要件3: Microsoft Foundry / 要件4: Azure Vision in Foundry Tools", "isCorrect": false },
      { "letter": "B", "text": "要件1: Microsoft Graph / 要件2: Microsoft Copilot Studio / 要件3: Azure AI Search / 要件4: Azure Vision in Foundry Tools", "isCorrect": false },
      { "letter": "C", "text": "要件1: Microsoft 365 Copilot / 要件2: Microsoft Foundry / 要件3: Microsoft Copilot Studio / 要件4: Azure AI Search", "isCorrect": false },
      { "letter": "D", "text": "要件1: Microsoft 365 Copilot / 要件2: Microsoft Copilot Studio / 要件3: Microsoft Foundry / 要件4: Azure Vision in Foundry Tools", "isCorrect": true }
    ],
    "explanation": "要件1はMicrosoft 365アプリ内で利用できるMicrosoft 365 Copilotが対応します。要件2はエージェントやエージェントフローをグラフィカルなローコード環境で作成できるMicrosoft Copilot Studioが対応します。要件3はモデルの選定・評価・デプロイ・監視を含むAIアプリケーション開発の統合プラットフォームであるMicrosoft Foundryが対応します。要件4は画像から視覚情報を抽出できるAzure Vision in Foundry Toolsが対応します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 442,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "Novaris社はAI変革プログラムの一環として、AIガバナンスと組織的な定着化を進めようとしています。次の3つの記述について、正しい(Yes)か誤り(No)かを評価してください。\n記述1: Novaris社は、戦略的な監督を行い、責任あるAIのレビュー要件を定める部門横断的なAI評議会を設置すべきである。\n記述2: 部門ごとのAIチャンピオンは、AI評議会の代わりにセキュリティ・プライバシー・法務・高リスクなAIに関する意思決定を承認すべきである。\n記述3: Novaris社は、全社展開を承認する前に、定着化チームと効果測定を伴うパイロット運用を実施すべきである。\n正しい組み合わせはどれですか。",
    "options": [
      { "letter": "A", "text": "記述1: 誤り(No) / 記述2: 正しい(Yes) / 記述3: 誤り(No)", "isCorrect": false },
      { "letter": "B", "text": "記述1: 正しい(Yes) / 記述2: 誤り(No) / 記述3: 正しい(Yes)", "isCorrect": true },
      { "letter": "C", "text": "記述1: 正しい(Yes) / 記述2: 正しい(Yes) / 記述3: 誤り(No)", "isCorrect": false },
      { "letter": "D", "text": "記述1: 誤り(No) / 記述2: 誤り(No) / 記述3: 正しい(Yes)", "isCorrect": false }
    ],
    "explanation": "記述1は正しいです。部門横断的なAI評議会は戦略面の監督を行い、セキュリティ・プライバシー・法務・データ・現場運用・責任あるAIの要件を調整する役割を持ちます。記述2は誤りです。AIチャンピオンは利用促進や学習支援を担いますが、正式なガバナンスや専門部門による承認の代わりにはなりません。記述3は正しいです。定着化チーム、成果指標、チャンピオン、パイロットでのフィードバック、段階的な展開は、従業員の不安に対応しながら安全に定着化を進めるうえで重要です。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 443,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso社は、社内の業務プロセスを改善するためにMicrosoftのAIサービスを活用する予定です。次の3つの要件それぞれについて、適切なMicrosoftのAI機能を選ぶ必要があります。\n要件1: 企業内の文書やインデックスから関連情報を取得し、生成AIの応答をグラウンディングする。\n要件2: アップロードされた画像を分析し、視覚的な情報を抽出する。\n要件3: エンタープライズ向けAIアプリケーションの構築、デプロイ、管理、ガバナンスを行う統合プラットフォームを提供する。\nどの組み合わせを使用すればよいですか。",
    "options": [
      { "letter": "A", "text": "要件1: Azure Vision in Foundry Tools / 要件2: Azure AI Search / 要件3: Microsoft Foundry", "isCorrect": false },
      { "letter": "B", "text": "要件1: Microsoft Foundry / 要件2: Azure Vision in Foundry Tools / 要件3: Azure AI Search", "isCorrect": false },
      { "letter": "C", "text": "要件1: Azure AI Search / 要件2: Microsoft Purview eDiscovery / 要件3: Microsoft Foundry", "isCorrect": false },
      { "letter": "D", "text": "要件1: Azure AI Search / 要件2: Azure Vision in Foundry Tools / 要件3: Microsoft Foundry", "isCorrect": true }
    ],
    "explanation": "要件1は、企業内のコンテンツやインデックスから関連情報を取得して生成AIの応答をグラウンディングできるAzure AI Searchが対応します。これは検索拡張生成(RAG)のシナリオでよく使われます。要件2は画像分析に対応するAzure Vision in Foundry Toolsが対応します。要件3は、エンタープライズ向けAIアプリケーションの構築・デプロイ・管理・ガバナンスを行う統合プラットフォームであるMicrosoft Foundryが対応します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 444,
    "category": "生成AIソリューションのビジネス価値を特定する",
    "questionText": "食品メーカーのEvercrest Foods社は、AI変革プログラムの一環として、品質に関する調査業務の改善に使用するMicrosoftサービスを選定する必要があります。次の4つの要件があります。\n要件1: Word、Outlook、Teams、PowerPoint、Excel内でAI支援を提供する。\n要件2: 承認済みの手順を取得し、品質検査ワークフローを開始できる、グラフィカルなローコードの社内エージェントを作成する。\n要件3: カスタマイズしたクレーム分類モデルの選定、評価、デプロイ、監視を行うエンタープライズ向けプラットフォームを提供する。\n要件4: パッケージ写真から印字されたロットコード、有効期限、アレルゲン情報を抽出する。\nどの組み合わせを使用すればよいですか。",
    "options": [
      { "letter": "A", "text": "要件1: Microsoft 365 Copilot / 要件2: Azure AI Search / 要件3: Microsoft Foundry / 要件4: Azure Vision in Foundry Tools", "isCorrect": false },
      { "letter": "B", "text": "要件1: Microsoft 365 Copilot / 要件2: Microsoft Copilot Studio / 要件3: Microsoft Foundry / 要件4: Azure Vision in Foundry Tools", "isCorrect": true },
      { "letter": "C", "text": "要件1: Microsoft Graph / 要件2: Microsoft Copilot Studio / 要件3: Azure AI Search / 要件4: Azure Vision in Foundry Tools", "isCorrect": false },
      { "letter": "D", "text": "要件1: Microsoft 365 Copilot / 要件2: Microsoft Foundry / 要件3: Microsoft Copilot Studio / 要件4: Azure AI Search", "isCorrect": false }
    ],
    "explanation": "要件1はMicrosoft 365アプリ内でAI支援を提供するMicrosoft 365 Copilotが対応します。要件2は、エージェントやエージェントフローをグラフィカルなローコード環境で作成し、承認済みの業務アクションを呼び出せるMicrosoft Copilot Studioが対応します。要件3は、モデルの選定・評価・デプロイ・監視を含むAIアプリケーション開発のための広範なエンタープライズ環境であるMicrosoft Foundryが対応します。要件4は、パッケージ画像から印字テキストを抽出できるAzure Vision in Foundry Toolsが対応します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 445,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "ある小売企業は複数のAI導入を計画しており、それぞれの要件に最も適したMicrosoftの機能または商用モデルを選定する必要があります。\n要件1: アップロードされた商品画像からテキスト、オブジェクト、視覚的属性を抽出する。\n要件2: ベクトル検索とハイブリッド検索を使って、企業内コンテンツ全体からAIアプリケーションをグラウンディングする。\n要件3: 統合されたエンタープライズプラットフォームから、モデルとエージェントを構築、評価、ガバナンス、デプロイする。\n要件4: 予測可能で一貫して利用量の多いAI利用における単価を削減する。\nどの組み合わせを使用すればよいですか。",
    "options": [
      { "letter": "A", "text": "要件1: Azure Vision in Foundry Tools / 要件2: Microsoft Foundry / 要件3: Azure AI Search / 要件4: 従量課金制(Pay-as-you-go)", "isCorrect": false },
      { "letter": "B", "text": "要件1: Azure AI Search / 要件2: Azure Vision in Foundry Tools / 要件3: Microsoft Foundry / 要件4: コミットメント層(Commitment tier)", "isCorrect": false },
      { "letter": "C", "text": "要件1: Azure Vision in Foundry Tools / 要件2: Azure AI Search / 要件3: Microsoft Foundry / 要件4: コミットメント層(Commitment tier)", "isCorrect": true },
      { "letter": "D", "text": "要件1: Azure Vision in Foundry Tools / 要件2: Azure AI Search / 要件3: Microsoft Copilot Studio / 要件4: 従量課金制(Pay-as-you-go)", "isCorrect": false }
    ],
    "explanation": "要件1は、画像の特徴やテキストを分析できるAzure Vision in Foundry Toolsが対応します。要件2は、キーワード検索・ベクトル検索・ハイブリッド検索に対応し、生成AIソリューションを企業データでグラウンディングするためによく使われるAzure AI Searchが対応します。要件3は、モデルの選定や、エンタープライズ向けAIソリューションの構築・評価・保護・デプロイを行う統合環境であるMicrosoft Foundryが対応します。要件4は、利用量が予測可能で安定している組織向けに、従量課金ではなく特定の利用レベルにコミットするコミットメント層が対応します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 446,
    "category": "Microsoft の AI アプリとサービスの利点、機能、および機会を特定する",
    "questionText": "Contoso Retail社は、コンタクトセンター向けのAIアシスタントを設計しています。要件は次のとおりです。\n要件1: エージェントが顧客からの手紙や配送メモ、商品ラベルの写真をアップロードし、自動的にテキストを抽出できるようにする。\n要件2: エージェントが、サポート向けに関連性を調整した自然言語クエリで、ナレッジ記事、過去のチケット、ポリシーPDFを横断的に検索できるようにする。\n要件3: プラットフォームチームが、モデルやツールを組み込み、アシスタントを構成し、ガバナンスと可観測性を管理できる中心的な環境を提供する。\n同社はAzure AI Vision、Azure AI Search、Azure AI Foundryを使用したいと考えています。各要件を正しいAzureのAIサービスに対応させるには、どの組み合わせ(要件1、要件2、要件3の順)が最も適切ですか。",
    "options": [
      { "letter": "A", "text": "要件1: Azure AI Search / 要件2: Azure AI Foundry / 要件3: Azure AI Vision", "isCorrect": false },
      { "letter": "B", "text": "要件1: Azure AI Foundry / 要件2: Azure AI Vision / 要件3: Azure AI Search", "isCorrect": false },
      { "letter": "C", "text": "要件1: Azure AI Vision / 要件2: Azure AI Search / 要件3: Azure AI Foundry", "isCorrect": true },
      { "letter": "D", "text": "要件1: Azure AI Search / 要件2: Azure AI Vision / 要件3: Azure AI Foundry", "isCorrect": false }
    ],
    "explanation": "Azure AI Visionは、画像や文書を解析し、印字・手書き文字の抽出にも対応するため、手紙や配送メモ、ラベルの読み取りという要件1に最も適しています。Azure AI Searchは、多様なコンテンツを索引化し、自然言語クエリによる高度な検索を実現できるため、ナレッジ記事やチケットを対象とする要件2に対応します。Azure AI Foundryは、モデルやツールを組み合わせ、アシスタントの構成やガバナンス・監視を一元管理できる統合環境であるため、要件3に対応します。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
  {
    "id": 447,
    "category": "Microsoft の AI アプリとサービスの実装と採用戦略を特定する",
    "questionText": "AI変革リーダーは、次の2つのAzure AIワークロードを計画しています。\n・使用量が予測しにくい、実験的な生成AIのパイロット運用\n・安定して高トラフィックが続く、定常的なカスタマーサービス向けボット\nそれぞれのパターンに合ったコストモデルを選ぶ必要があります。\n空欄を埋めてください。「使用量が予測しにくいワークロードには通常__________が最適であり、安定して予測可能な使用量には__________またはプリペイドモデルによってコストを削減できる。」\n正しい組み合わせはどれですか。",
    "options": [
      { "letter": "A", "text": "従量課金制(Pay-as-you-go) / コミットメント層またはプリペイド", "isCorrect": true },
      { "letter": "B", "text": "コミットメント層 / ユーザーごとのデスクトップライセンス", "isCorrect": false },
      { "letter": "C", "text": "無料トライアルクレジット / すべてのAzureサービスにまたがる複雑な割引付きの長期固定料金サブスクリプション", "isCorrect": false },
      { "letter": "D", "text": "スポット価格 / 学生向けサブスクリプション", "isCorrect": false }
    ],
    "explanation": "従量課金制は実際に使用した分だけ支払う仕組みのため、パイロット運用や変動の大きいワークロードに適しています。一方、安定して予測可能なワークロードには、使用量をコミットすることで割引や予測可能な支出が得られるコミットメント層やプリペイドモデルが適しています。コミットメント層とユーザーごとのデスクトップライセンス、無料トライアル、スポット価格や学生向け料金は、いずれもAzure AIワークロードの標準的なコストモデルのパターンには当てはまりません。",
    "multiSelect": false,
    "requiredCount": 1,
    "tags": []
  },
];
